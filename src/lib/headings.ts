export interface Heading {
  text: string;
  id: string;
}

// "Instaling omarchy (Manual)" -> "instaling-omarchy-manual"
export function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Collects the `##` headings of an article for the table of contents.
// The ids match the ones MarkdownViewer gives each h2.
export function getHeadings(markdown: string): Heading[] {
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, "");
  const headings = [...withoutCode.matchAll(/^##\s+(.+?)\s*#*\s*$/gm)].map(
    ([, raw]) => {
      const text = raw
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/[*_`]/g, "")
        .trim();
      return { text, id: slugify(text) };
    }
  );

  // footnotes render a "Sources" section at the end of the article
  if (/^\[\^[^\]]+\]:/m.test(withoutCode)) {
    headings.push({ text: "Sources", id: "footnote-label" });
  }

  return headings;
}
