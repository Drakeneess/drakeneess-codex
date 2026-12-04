"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CodexSeal } from "./CodexSeal";
import { CODEX_BRAND } from "@/lib/codex-brand";
import styles from "./LibraryShell.module.css";
const nav = [{href:"/stories",label:"Historias"},{href:"/codex",label:"Códice"},{href:"/archive",label:"Archivo"},{href:"/about",label:"Acerca de"}];
export function Navbar() {
 const pathname=usePathname();
 return <header className={styles.header}><nav aria-label="Navegación principal" className={styles.nav}>
 <Link href="/" className={styles.brand} aria-label={CODEX_BRAND}><CodexSeal className={styles.sigil}/><span className={styles.brandText}><span>The Darkest Advance</span><strong>The Codex</strong></span></Link>
 <div className={styles.navlinks}>{nav.map(item=><Link key={item.href} href={item.href} aria-current={pathname===item.href?"page":undefined}>{item.label}</Link>)}</div>
 </nav></header>;
}
