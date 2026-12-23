import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

/** The docs frame: sidebar, search, and page tree. */
export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <DocsLayout tree={source.getPageTree()} sidebar={{ prefetch: false }} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
