import Link from "next/link";
import type { StorySummary } from "@/lib/stories";
import { getStoryStatusLabel } from "@/lib/story-profile";
import styles from "./StoryCard.module.css";

function EngravedBookplate(){
 return <svg className={styles.bookplate} viewBox="0 0 180 220" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1">
  <path d="M10 205V91Q10 49 90 8Q170 49 170 91V205M17 205V92Q17 55 90 17Q163 55 163 92V205M25 205V94Q25 64 90 27Q155 64 155 94V205"/>
  <path d="M38 195V105Q38 77 90 48Q142 77 142 105V195M45 195V108Q45 85 90 59Q135 85 135 108V195"/>
  <path d="M90 60V196M45 110H135M45 160H135M38 196H142M26 205H154M18 211H162"/>
  <path d="M48 154V126Q48 116 68 104Q88 116 88 126V154M92 154V126Q92 116 112 104Q132 116 132 126V154M48 195V176Q48 167 68 157Q88 167 88 176V195M92 195V176Q92 167 112 157Q132 167 132 176V195"/>
  <path d="M90 71L103 89L90 107L77 89Z M90 80L97 89L90 98L83 89Z"/>
 </svg>;
}
export function ArchiveFallbackCard({story}:{story:StorySummary}){
 const image=story.assets.coverImageUrl || story.assets.heroImageUrl;
 const initial=Array.from(story.title.trim())[0]?.toLocaleUpperCase() || "";
 return <article className={styles.host}><Link href={`/stories/${encodeURIComponent(story.slug)}`} aria-label={`Abrir ${story.title}`} data-card-origin="archive" className={styles.archiveCard}>
  {image?<div className={styles.archiveArt}><img src={image} alt="" loading="lazy" decoding="async"/></div>:<div className={styles.archivePlate} aria-hidden="true"><EngravedBookplate/><span>{initial}</span></div>}
  <div className={styles.archiveCopy}>
   <div className={styles.archiveMeta}><span data-status={story.profile.status} className={styles.statusMark}/><span>{getStoryStatusLabel(story.profile.status)}</span></div>
   <div className={styles.archiveTitle}>{story.assets.logoImageUrl&&<img className={styles.logo} src={story.assets.logoImageUrl} alt="" loading="lazy" decoding="async"/>}<h2>{story.title}</h2>{story.profile.subtitle&&<p className={styles.archiveSubtitle}>{story.profile.subtitle}</p>}</div>
   {story.description&&<p className={styles.archiveDescription}>{story.description}</p>}
   {story.profile.genres.length>0&&<p className={styles.archiveGenres}>{story.profile.genres.slice(0,3).join(" · ")}</p>}
   <div className={styles.archiveBottom}><span>{story.chapterCount} {story.chapterCount===1?"capítulo":"capítulos"}{story.profile.authorName?" · "+story.profile.authorName:""}</span><span className={styles.archiveOpen}>Abrir obra <span aria-hidden="true">→</span></span></div>
  </div>
 </Link></article>;
}
