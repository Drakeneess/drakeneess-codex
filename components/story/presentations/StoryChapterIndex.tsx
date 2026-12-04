import Link from "next/link";
import { EngravedRule } from "@/components/home/HeroEngravings";
import { usesArchiveLandingIdentity } from "@/lib/story-profile";
import type { Story } from "@/lib/stories";
import styles from "./StoryPresentation.module.css";
export function StoryChapterIndex({story}:{story:Story}){
 return <section className={styles.index} aria-labelledby="chapter-index-title">
  {usesArchiveLandingIdentity(story.visuals)&&<div className={styles.indexOrnament}><EngravedRule className={styles.indexRule}/></div>}
  <div className={styles.indexHead}><div><p className={styles.kicker}>ÍNDICE DE LECTURA</p><h2 id="chapter-index-title">Capítulos</h2></div><span className={styles.indexCount}>{String(story.chapters.length).padStart(2,"0")} <span aria-hidden="true">/</span> PUBLICADOS</span></div>
  {story.chapters.length===0?<div className={styles.empty} data-chapter-empty="">
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M24 12Q13 7 5 11V35Q15 31 24 38Q33 31 43 35V11Q35 7 24 12ZM24 12V38M10 16Q16 14 20 17M10 21Q16 19 20 22M28 17Q34 14 38 16M28 22Q34 19 38 21"/></svg>
    <div><h3>Sin capítulos publicados</h3><p>Esta obra todavía no tiene capítulos disponibles para lectura.</p></div>
  </div>:<ol className={styles.chapters}>{story.chapters.map(chapter=><li key={chapter.slug}>
    <Link href={`/stories/${encodeURIComponent(story.slug)}/chapters/${encodeURIComponent(chapter.slug)}`} className={styles.chapter} data-chapter-entry="">
      <span className={styles.chapterNumber} aria-hidden="true">{String(chapter.number).padStart(2,"0")}</span>
      <div className={styles.chapterCopy}><p>Capítulo {chapter.number}</p><h3>{chapter.title}</h3></div>
      <span className={styles.chapterAction} aria-hidden="true">Leer <span>→</span></span>
    </Link>
  </li>)}</ol>}
 </section>;
}
