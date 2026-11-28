import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { isValidElement, type ReactNode } from "react";
import { slugify } from "@/lib/headings";

// plain text of a heading, e.g. "Using **Arduino**" -> "Using Arduino"
function getText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return getText(node.props.children);
  }
  return "";
}

export const MarkdownViewer = ({ content }: { content: string }) => (
  <div className="prose max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-secondary-foreground prose-a:text-secondary-foreground prose-a:no-underline prose-ul:text-secondary-foreground prose-ol:text-secondary-foreground prose-strong:text-secondary-foreground prose-code:bg-muted prose-code:text-foreground prose-code:rounded prose-code:px-1 prose-code:py-0.5 prose-code:text-sm prose-code:font-mono">
    <ReactMarkdown
      components={{
        img: ({ src, alt }) => (
          <img
            src={src}
            alt={alt ?? ""}
            className="w-full rounded-xl my-4 object-cover"
            loading="lazy"
          />
        ),
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        a: ({ node, href, children, ...props }) => {
          const isExternal = href?.startsWith("http");
          if (!isExternal) {
            const isFootnoteRef = "data-footnote-ref" in props;
            return (
              <a
                href={href}
                {...props}
                className={isFootnoteRef ? "font-bold" : props.className}
              >
                {children}
              </a>
            );
          }
          return (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="items-center text-foreground hover:underline"
            >
              <span className="text-md">🔗</span>
              <span className="font-medium truncate">{children}</span>
            </a>
          );
        },
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        h2: ({ node, id, children, ...props }) => (
          <h2
            {...props}
            id={id ?? slugify(getText(children))}
            className="scroll-mt-24"
          >
            {children}
          </h2>
        ),
      }}
      remarkPlugins={[remarkGfm]}
      remarkRehypeOptions={{
        footnoteLabel: "Sources",
        footnoteLabelTagName: "h2",
        footnoteBackLabel: "Back to text",
      }}
      rehypePlugins={[rehypeRaw]}
    >
      {content}
    </ReactMarkdown>
  </div>
);
