import Link from "next/link";
import parse, { attributesToProps, domToReact, type DOMNode, type HTMLReactParserOptions } from "html-react-parser";
import { Element } from "html-react-parser";
import { dashboardSources } from "@/lib/images";
import { ContentEnhancer } from "./ContentEnhancer";

const options: HTMLReactParserOptions = {
  replace(node) {
    if (!(node instanceof Element)) return;
    const { href, target } = node.attribs;
    // Internal links become client-side navigations; files and new tabs stay plain.
    if (node.name === "a" && href?.startsWith("/") && !target && !/\.\w+$/.test(href.split(/[?#]/)[0])) {
      const { href: _href, ...props } = attributesToProps(node.attribs);
      return <Link href={href} prefetch={false} {...props}>{domToReact(node.children as DOMNode[], options)}</Link>;
    }
    const sources = node.name === "img" && dashboardSources(node.attribs.src ?? "");
    if (sources) return <img {...attributesToProps(node.attribs)} alt={node.attribs.alt ?? ""} srcSet={sources} sizes="(min-width: 1024px) 660px, 100vw" />;
    if (node.name === "table" && !node.attribs.class?.startsWith("mu-")) {
      return <div className="table-scroll" tabIndex={0} role="region" aria-label="Table"><table {...attributesToProps(node.attribs)}>{domToReact(node.children as DOMNode[], options)}</table></div>;
    }
  },
};

/** Renders a page body from content/pages with the shared inner-page styling. */
export function PageContent({ html, template }: { html: string; template: "page" | "guide" }) {
  return (
    <div data-content className={template === "guide" ? "guide-content" : "page-content"}>
      {parse(html, options)}
      <ContentEnhancer />
    </div>
  );
}
