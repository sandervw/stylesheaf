import type { Metadata } from "next";
import { Provider } from "@/components/provider";
import { SITE_URL } from "../../core/catalog/index.ts";
import "./global.css";

export const metadata: Metadata = {
  title: { default: "Stylesheaf", template: "%s · Stylesheaf" },
  description: "React and Tailwind component libraries, one per aesthetic.",
  metadataBase: new URL(SITE_URL),
  // Each page's own address; previews reuse its title and description.
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "Stylesheaf", url: "./" },
  twitter: { card: "summary_large_image" },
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
