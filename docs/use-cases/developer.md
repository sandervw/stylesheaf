# Browse and install

**UC-01 Browse a library.** Steps: open the home page; choose Mission School. Expected: the home page lists each live library with its name and era; Mission School's page shows every component in its catalog, each previewed in its style, each linking to its own page.

**UC-02 Try a component.** Steps: open Mission School's dialog page; open the dialog in the preview, then close it with the Escape key; open the tabs page and switch tabs with the arrow keys; open the button page and press the copy control beside the Base UI install command. Expected: each preview responds to mouse and keyboard; the page lists the component's props; an install command is shown for Base UI and for Radix; the clipboard holds the exact command shown.

**UC-03 Install a component.** Steps: open the Mission School button page; in the empty Base UI project, run the Base UI install command shown; build the project and open its page, which renders the button; repeat with the Radix command in the empty Radix project. Expected: in each project the command finishes without prompts or errors, `src/components/ui/button.tsx` exists, the build succeeds, and the button renders with the same colors, font, and border as the site's preview; in the Radix project the button accepts `asChild`, in the Base UI project `render`. Asking for an item that does not exist fails with a not-found message and changes no file.

**UC-04 Search the docs.** Steps: open the search; type "dialog"; choose the first result. Expected: results appear as you type, the Mission School dialog page is among them, and choosing it opens that page.
