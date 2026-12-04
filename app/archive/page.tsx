import { LibraryShell } from "@/components/layout/LibraryShell";
import { ArchiveSection } from "@/components/home/ArchiveSection";
import styles from "@/components/home/Home.module.css";
export default function Page(){return <LibraryShell><main className={styles.home}><ArchiveSection as="h1" index="IV / Archivo" title="Expedientes y registros"><p className={styles.institutionalCopy}>Documentos complementarios, reportes, fichas, cronologías y otros registros relacionados con las obras publicadas en el Codex.</p></ArchiveSection></main></LibraryShell>;}
