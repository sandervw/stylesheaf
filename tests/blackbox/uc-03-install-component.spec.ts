import { exec } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { expect, test, type Locator, type Page } from "@playwright/test";

const PUBLISHED_URL = "https://stylesheaf.dev";
const INSTALLED_URL = "http://installed.test";
const FIXTURES = path.join(import.meta.dirname, "..", "fixtures");

// Each empty project, and its base's way to swap a button's element.
const PROJECTS = [
  { base: "Base UI", folder: "base-ui", linkSource: '<Button nativeButton={false} render={<a href="#docs" />}>Docs</Button>' },
  { base: "Radix", folder: "radix", linkSource: '<Button asChild><a href="#docs">Docs</a></Button>' },
];

/** Runs a command in a project, with nobody to answer prompts. */
function run(command: string, project: string) {
  const running = promisify(exec)(command, { cwd: project });
  running.child.stdin?.end();
  return running;
}

/** A button's colors, font, and torn border, as the browser draws them. */
async function lookOf(button: Locator) {
  const { textures, ...look } = await button.evaluate((element) => {
    const text = getComputedStyle(element);
    const paper = getComputedStyle(element, "::before");
    return {
      color: text.color,
      font: text.font,
      hasFont: document.fonts.check(text.font, element.textContent ?? ""),
      size: [text.height, text.padding],
      paper: paper.backgroundColor,
      textures: [paper.backgroundImage, paper.backgroundBlendMode, paper.maskImage],
    };
  });
  // Textures are long embedded images, so compare their digests.
  return { ...look, textures: textures.map((texture) => createHash("sha256").update(texture).digest("hex")) };
}

/** Opens a project's build as a site of its own, fonts loaded. */
async function openBuild(page: Page, project: string) {
  await page.route(`${INSTALLED_URL}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    return route.fulfill({ path: path.join(project, "dist", pathname === "/" ? "index.html" : pathname) });
  });
  await page.goto(INSTALLED_URL);
  // Fonts count as ready until something drawn asks for one.
  await expect(page.getByRole("button", { name: "Primary" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}

test("UC-03 Install a component", async ({ page, context, baseURL }) => {
  test.setTimeout(85_000);
  await page.goto("/mission-school/button");
  await page.evaluate(() => document.fonts.ready);
  const previewLook = await lookOf(page.getByRole("region", { name: "Preview" }).getByRole("button", { name: "Primary" }));
  expect(previewLook.hasFont).toBe(true);

  await Promise.all(
    PROJECTS.map(async ({ base, folder, linkSource }) => {
      const shown = await page.getByRole("group", { name: base }).getByText(/shadcn.* add /).innerText();
      // The fixture's locked CLI stands in for the latest one.
      const command = shown.replace(PUBLISHED_URL, baseURL!).replace("npx shadcn@latest", "npx --no shadcn");
      const project = mkdtempSync(path.join(tmpdir(), `uc-03-${folder}-`));
      cpSync(path.join(FIXTURES, folder), project, { recursive: true });
      await run("npm ci --no-audit --no-fund", project);

      // A missing item is not found, and changes no file.
      const failure = await run(command.replace("-button", "-no-such-item"), project).catch((error) => error);
      expect(`${failure.stdout}${failure.stderr}`).toMatch(/not found/i);
      expect(failure.code).toBeGreaterThan(0);
      for (const file of ["package.json", "components.json", "src/index.css"]) {
        expect(readFileSync(path.join(project, file)), file).toEqual(readFileSync(path.join(FIXTURES, folder, file)));
      }

      // The command shown installs the button, and the project builds.
      await run(command, project);
      expect(readFileSync(path.join(project, "src/components/ui/button.tsx"), "utf8")).toContain("Button");
      writeFileSync(
        path.join(project, "src/App.tsx"),
        `import { Button } from "@/components/ui/button"\nexport function App() {\n  return <main><Button>Primary</Button>${linkSource}</main>\n}\n`,
      );
      await run("npm run build", project);

      // It looks like the site's preview, and can become a link.
      const installed = await context.newPage();
      await openBuild(installed, project);
      expect(await lookOf(installed.getByRole("button", { name: "Primary" })), base).toEqual(previewLook);
      const link = installed.locator('a[href="#docs"]');
      await expect(link).toHaveText("Docs");
      expect(await lookOf(link), base).toEqual(previewLook);
      rmSync(project, { recursive: true, force: true });
    }),
  );
});
