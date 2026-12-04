import { LibraryShell } from "@/components/layout/LibraryShell";
export default function CodexPage() {
  return (
    <LibraryShell><main className="px-6 py-20">
      <section className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-[0.35em] text-[var(--codex-platinum)]">
          Códice
        </p>

        <h1 className="codex-serif mt-3 text-5xl font-bold text-[var(--codex-text)]">
          Lore, conceptos y sistemas
        </h1>

        <p className="mt-6 max-w-2xl leading-8 text-[var(--codex-muted)]">
          Personajes, facciones, líneas temporales, tecnologías, criaturas y
          otros elementos que ayudan a organizar el contexto de cada obra.
        </p>
      </section>
    </main></LibraryShell>
  );
}
