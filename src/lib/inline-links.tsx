import type { ReactNode } from "react";

// Liens internes : [ancre](/chemin) dans les textes de blog -> <a>.
export function renderInline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\((?:\/|https?:\/\/)[^)]*\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(((?:\/|https?:\/\/)[^)]*)\)$/);
    if (!m) return part;
    return (
      <a key={i} href={m[2]} {...(m[2].startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-primary underline underline-offset-2 hover:text-primary/80">
        {m[1]}
      </a>
    );
  });
}
