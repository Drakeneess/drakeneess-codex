import { LibraryShell } from "@/components/layout/LibraryShell";
import { ArchiveSection } from "@/components/home/ArchiveSection";
import styles from "@/components/home/Home.module.css";
export default function Page(){return <LibraryShell><main className={styles.home}><ArchiveSection as="h1" index="V / Acerca de" title="Sobre The Darkest Advance — The Codex"><p className={styles.institutionalCopy}>Una biblioteca digital para publicar y consultar historias, capítulos y material complementario de The Darkest Advance en un mismo lugar.</p></ArchiveSection></main></LibraryShell>;}
