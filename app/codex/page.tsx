import { LibraryShell } from "@/components/layout/LibraryShell";
import { ArchiveSection } from "@/components/home/ArchiveSection";
import styles from "@/components/home/Home.module.css";
export default function Page(){return <LibraryShell><main className={styles.home}><ArchiveSection as="h1" index="III / Códice" title="Lore, conceptos y sistemas"><p className={styles.institutionalCopy}>Personajes, facciones, líneas temporales, tecnologías, criaturas y otros elementos que ayudan a organizar el contexto de cada obra.</p></ArchiveSection></main></LibraryShell>;}
