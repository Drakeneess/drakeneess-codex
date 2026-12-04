import { LibraryShell } from "@/components/layout/LibraryShell";
export default function AboutPage() {
  return (
    <LibraryShell><main className="px-6 py-20">
      <section className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-[0.35em] text-[var(--codex-platinum)]">
          Acerca de
        </p>

        <h1 className="codex-serif mt-3 text-5xl font-bold text-[var(--codex-text)]">
          Sobre The Drakeneess Codex
        </h1>

        <p className="mt-6 max-w-2xl leading-8 text-[var(--codex-muted)]">
          Una biblioteca digital para publicar y consultar historias, capítulos
          y material complementario de The Darkest Advance en un mismo lugar.
        </p>
      </section>
    </main></LibraryShell>
  );
}
