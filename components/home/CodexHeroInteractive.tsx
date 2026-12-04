"use client";
import Link from "next/link";
import {useState} from "react";
import { CodexSeal } from "@/components/layout/CodexSeal";
import styles from "./Home.module.css";
export function CodexHeroInteractive({storyCount,archiveAvailable}:{storyCount:string;archiveAvailable:boolean}){
 const [open,setOpen]=useState(false);
 return <section className={styles.hero} aria-labelledby="codex-title">
 <div className={styles.ornament} aria-hidden="true"><i/><i/><i/></div>
 <div className={styles.heroInner}>
 <div className={styles.masthead}><span>THE DARKEST ADVANCE</span><span>ARCHIVUM / 01</span></div>
 <div className={styles.heroContent}><div className={styles.heroCopy}><p className={styles.eyebrow}>Biblioteca de mundos imposibles</p><h1 id="codex-title">The Drakeneess <em>Codex</em></h1><p className={styles.intro}>Un archivo vivo de historias, documentos y universos. Cada obra abre una puerta distinta.</p><div className={styles.actions}><Link className={styles.primary} href="/stories">Entrar en la biblioteca <span>→</span></Link><Link className={styles.textLink} href="/archive">Consultar archivo</Link></div></div>
 <div className={styles.sealStage}><button className={styles.seal} aria-expanded={open} aria-controls="archive-register" onClick={()=>setOpen(v=>!v)}><CodexSeal className={styles.mark}/><span className={styles.sealCaption}>{open?"Cerrar registro":"Abrir registro"}</span></button><div id="archive-register" className={styles.register} hidden={!open}><span>{archiveAvailable?"Archivo conectado":"Archivo no disponible"}</span><span>{storyCount} obras registradas</span></div></div></div>
 <div className={styles.masthead}><span>ÍNDICE / COLECCIÓN PÚBLICA</span><span>{storyCount} OBRAS</span></div>
 </div></section>;
}
