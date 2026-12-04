type ArchiveNoteProps = {
  type?: "evidence" | "warning" | "comment";
  code?: string;
  children: React.ReactNode;
};

export function ArchiveNote({
  type = "comment",
  code = "ARCHIVE",
  children,
}: ArchiveNoteProps) {
  return (
    <aside className="my-8 rounded-2xl border border-[var(--story-accent-soft)]/30 bg-[var(--story-accent-soft)]/[0.06] p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--story-accent-soft)]">
          {type}
        </p>
        <p className="font-mono text-xs text-[var(--story-muted)]">{code}</p>
      </div>

      <div className="text-sm leading-7 text-[var(--story-text)]">{children}</div>
    </aside>
  );
}