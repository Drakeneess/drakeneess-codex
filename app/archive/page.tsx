import { LibraryShell } from "@/components/layout/LibraryShell";
export default function ArchivePage() {
  return (
    <LibraryShell><main className="px-6 py-20">
      <section className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-[0.35em] text-[var(--codex-platinum)]">
          Archivo
        </p>

        <h1 className="codex-serif mt-3 text-5xl font-bold text-[var(--codex-text)]">
          Expedientes y registros
        </h1>

        <p className="mt-6 max-w-2xl leading-8 text-[var(--codex-muted)]">
          Documentos complementarios, reportes, fichas, cronologías y otros
          registros relacionados con las obras publicadas en el Codex.
        </p>
      </section>
    </main></LibraryShell>
  );
}
