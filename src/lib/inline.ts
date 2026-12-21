// Tiny formatter for text passed to components as props: `code` and **bold**, everything else escaped.
export function inline(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

/** Strips blank edges and shared indentation. MDX removes two spaces from code in a prop, so lessons indent it by two. */
export function dedent(code: string): string {
  const lines = code.replace(/^\s*\n|\n\s*$/g, "").split("\n");
  const cut = Math.min(...lines.filter((l) => l.trim()).map((l) => l.search(/\S/)));
  return lines.map((l) => l.slice(cut)).join("\n");
}
