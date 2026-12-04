"use client";
import Link from "next/link";
import {useState} from "react";
import { CodexSeal } from "@/components/layout/CodexSeal";
import { EngravedRule, HeroEngravings, HeraldicEngraving } from "./HeroEngravings";
import styles from "./Home.module.css";

export function CodexHeroInteractive({storyCount,archiveAvailable}:{storyCount:string;archiveAvailable:boolean}){
 const [open,setOpen]=useState(false);
 return <section className={styles.hero} aria-labelledby="codex-title">
   <div className={styles.damask} aria-hidden="true"/>
   <HeroEngravings/>
   <div className={styles.heroInner}>
     <div className={styles.masthead}><span>THE DARKEST ADVANCE</span><span className={styles.editionMark} aria-hidden="true"><CodexSeal className={styles.editionRune}/> · Ⅰ</span><span>ARCHIVUM / 01</span></div>
     <div className={styles.heroContent}>
       <div className={styles.heroCopy}>
         <EngravedRule className={styles.titleFlourish}/>
         <p className={styles.eyebrow}>Biblioteca de mundos imposibles</p>
         <h1 id="codex-title" aria-label="The Darkest Advance — The Codex"><span className={styles.titlePrefix}>The Darkest Advance</span> <em><span className={styles.titleArticle}>The </span>Codex</em></h1>
         <EngravedRule className={styles.titleRule}/>
         <p className={styles.intro}>Un archivo vivo de historias, documentos y universos. Cada obra abre una puerta distinta.</p>
         <div className={styles.actions}><Link className={styles.primary} href="/stories">Entrar en la biblioteca <span aria-hidden="true">→</span></Link><Link className={styles.textLink} href="/archive">Consultar archivo <span aria-hidden="true">→</span></Link></div>
       </div>
       <div className={styles.sealStage}>
         <button type="button" className={styles.seal} aria-label={open?"Cerrar registro del archivo":"Abrir registro del archivo"} aria-expanded={open} aria-controls="archive-register" onClick={()=>setOpen(v=>!v)}>
           <HeraldicEngraving/>
           <CodexSeal className={styles.mark} variant="ceremonial"/>
           <span className={styles.sealMotto}>ARCHIVUM</span>
           <span className={styles.sealCaption}>{open?"Cerrar registro":"Abrir registro"}</span>
         </button>
         <div id="archive-register" className={styles.register} hidden={!open}><span>{archiveAvailable?"Archivo conectado":"Archivo no disponible"}</span><span>{storyCount} obras registradas</span></div>
       </div>
     </div>
     <div className={styles.masthead}><span>ÍNDICE / COLECCIÓN PÚBLICA</span><span className={styles.editionMark} aria-hidden="true">Ⅰ</span><span>{storyCount} OBRAS</span></div>
   </div>
 </section>;
}
