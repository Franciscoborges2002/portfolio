// Shown next to articles marked `draft: true`. Drafts are only listed in
// `npm run dev`, so this never appears on the published site.
export function DraftBadge({ draft }: { draft: boolean }) {
  if (!draft) return null;

  return (
    <span className="ml-2 inline-block rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 align-middle text-xs font-medium text-amber-600 dark:text-amber-400">
      Draft · not published
    </span>
  );
}
