import { Marked, Renderer, type Tokens } from "marked";

export type TocItem = { id: string; text: string };

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);

/**
 * Renders trusted, first-party markdown (blog posts) to HTML and returns a
 * table of contents built from H2 headings. Headings get stable anchor IDs
 * and tables are wrapped for horizontal scrolling on mobile.
 */
export function renderMarkdown(md: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const base = new Renderer();

  const marked = new Marked({
    gfm: true,
    renderer: {
      heading(this: Renderer, { tokens, depth }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        const plain = inner.replace(/<[^>]+>/g, "");
        let id = slugify(plain) || `section-${used.size + 1}`;
        while (used.has(id)) id = `${id}-x`;
        used.add(id);
        if (depth === 2) toc.push({ id, text: plain });
        const level = Math.min(Math.max(depth, 2), 4);
        return `<h${level} id="${id}">${inner}</h${level}>\n`;
      },
      table(this: Renderer, token: Tokens.Table) {
        return `<div class="table-wrap">${base.table.call(this, token)}</div>`;
      },
    },
  });

  const html = marked.parse(md, { async: false }) as string;
  return { html, toc };
}

export function readingMinutes(md: string) {
  const words = md.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}
