import type { Library } from "../../core/catalog/index.ts";

/** What a component's demo holds, and what opening it shows. */
interface Demo {
  shown: string;
  opened?: string;
  /** Words behind each closed label. */
  behind?: Record<string, string | RegExp>;
}

/** Every library's demos, in order; patterns stand for its own words. */
export const SHARED_DEMOS: Record<string, Demo> = {
  button: {
    shown: `
      - button "Primary"
      - button "Secondary"
      - button "Outline"
      - button "Ghost"
      - button "Delete"
      - button "Link"
      - button "Disabled" [disabled]`,
  },
  card: {
    shown: `
      - text: /^A simple card A title, a line of text, and an action\\. Cards hold related content .+\\.$/
      - button "Learn more"`,
  },
  input: {
    shown: `
      - text: Name
      - textbox "Name":
        - /placeholder: Your name
        - text: Ada
      - text: Email
      - textbox "Email needs a full address" [invalid]: ada@
      - text: needs a full address`,
  },
  textarea: {
    shown: `
      - text: Message
      - textbox "Message":
        - /placeholder: Write a short message...`,
  },
  checkbox: {
    shown: `
      - checkbox "I agree to the terms" [checked]
      - text: I agree to the terms
      - checkbox "Send me updates"
      - text: Send me updates`,
  },
  select: {
    shown: `
      - combobox "Role": Teacher`,
    opened: `
      - listbox:
        - option "Student"
        - option "Teacher" [selected]
        - option "Visitor"`,
  },
  badge: {
    shown: `
      - text: New Beta Draft Late Link`,
  },
  alert: {
    shown: `
      - alert: /^Heads up! .+ what changed\\.$/
      - alert:
        - text: Something went wrong. Please check your input and
        - link "try again"
        - text: .`,
  },
  tabs: {
    shown: `
      - tablist:
        - tab "Overview" [selected]
        - tab "Usage"
        - tab "API"
      - tabpanel "Overview": An overview of the component.`,
    behind: { Usage: "Import it, then drop it in.", API: "Same props as shadcn." },
  },
  accordion: {
    shown: `
      - heading "What is {name}?" [level=3]:
        - button "What is {name}?" [expanded]
      - region "What is {name}?": /^A React component library .+\\.$/
      - heading "How do I install it?" [level=3]:
        - button "How do I install it?"
      - heading "Can I change the colours?" [level=3]:
        - button "Can I change the colours?"`,
    behind: {
      "How do I install it?": "One shadcn command per component.",
      "Can I change the colours?": /^Mostly\. Colours are theme variables, but .+\.$/,
    },
  },
  dialog: {
    shown: `
      - button "Open dialog"`,
    opened: `
      - dialog "Confirm action?":
        - heading "Confirm action?" [level=2]
        - paragraph: This will make a change.
        - button "Cancel"
        - button "Confirm"
        - button "Close"`,
  },
  tooltip: {
    shown: `
      - button "Hover me"`,
    opened: `
      - text: A helpful tip.`,
  },
  empty: {
    shown: `
      - text: No homework yet
      - paragraph: Assignments you add will show up here.
      - button "Add an assignment"`,
  },
};

/** What the CEO let one library add, by the part it ends. */
const APPROVED_EXTRAS: Record<string, Record<string, string>> = {
  "mission-school": {
    components: "face",
    alert: `
      - alert: Oh no. The save did not go through.`,
  },
  proof: {
    components: "progress",
    button: `
      - button "Loading"`,
    hero: `
      - paragraph: clear and short.`,
    sidebar: `
        - paragraph: /^nice coverage \\(\\d+\\)\\.$/`,
  },
};

/** What a library adds to a part, if anything. */
function extra(library: Library, part: string): string {
  return APPROVED_EXTRAS[library.slug]?.[part] ?? "";
}

/** The components a library's page shows, in order. */
export function expectedComponents(library: Library): string[] {
  return [...Object.keys(SHARED_DEMOS), extra(library, "components")].filter(Boolean);
}

/** One component's section: its heading, its demo, and nothing else. */
export function expectedDemo(library: Library, component: string, title: string): string {
  const { shown } = SHARED_DEMOS[component];
  return `
    - region "${title}":
      - /children: deep-equal
      - heading "${title}" [level=2]${shown.replaceAll("{name}", library.name)}${extra(library, component)}`;
}

/** What opening a component shows, and nothing else. */
export function expectedContent(opened: string): string {
  return `
      - /children: deep-equal${opened}`;
}

/** The page around the demos, top to bottom. */
export function expectedFrame(library: Library): string {
  return `
    - region "Coded mock-up":
      - /children: equal
      - navigation:
        - /children: deep-equal
        - text: ${library.name}
        - link "Docs"
        - link "Components"
        - link "GitHub"
        - textbox "Search":
          - /placeholder: Search...
      - heading /.+/ [level=1]
      - paragraph: /.+/
      - button "Get started"
      - code: npx shadcn@latest add @stylesheaf/${library.slug}-button${extra(library, "hero")}
      - complementary:
        - /children: equal
        - heading "Components" [level=2]
        - list${extra(library, "sidebar")}
      - main
      - text: ${library.name} A React component library.`;
}
