import Link from "next/link";
import { CodexSeal } from "./CodexSeal";
import { EngravedRule } from "@/components/home/HeroEngravings";
import { CODEX_BRAND } from "@/lib/codex-brand";
import styles from "./LibraryShell.module.css";
export function Footer(){return <footer className={styles.footer}><div className={styles.footerInner}><div className={styles.footerBrand}><CodexSeal className={styles.sigil}/><div><p className={styles.footerTitle}>{CODEX_BRAND}</p><p className={styles.footerLabel}>Archivo digital de The Darkest Advance. Cada obra conserva su propia voz, identidad y forma de lectura.</p></div></div><nav aria-label="Navegación secundaria" className={styles.navlinks}><Link href="/stories">Biblioteca</Link><Link href="/about">Acerca de</Link><Link href="https://thedarkestadvance.com">The Darkest Advance</Link></nav><div className={styles.footerColophon}><EngravedRule className={styles.footerRule}/><span>ARCHIVUM · COLECCIÓN PÚBLICA</span></div></div></footer>}
