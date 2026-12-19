import type { Metadata } from "next";
import { Provider } from "@/components/provider";
import "./global.css";

export const metadata: Metadata = {
  title: { default: "Stylesheaf", template: "%s · Stylesheaf" },
  description: "React and Tailwind component libraries, one per aesthetic.",
  metadataBase: new URL("https://stylesheaf.dev"),
};

/** The root document. */
export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
