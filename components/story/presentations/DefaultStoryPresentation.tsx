import Link from "next/link";
import type { Story } from "@/lib/stories";
import { EngravedRule, HeroEngravings } from "@/components/home/HeroEngravings";
import { usesArchiveLandingIdentity, getStoryStatusLabel } from "@/lib/story-profile";
import styles from "./StoryPresentation.module.css";

function Bookplate({title}:{title:string}){
 return <div className={styles.bookplate} aria-hidden="true">
   <svg viewBox="0 0 240 300" fill="none" stroke="currentColor" strokeWidth="1.1" className={styles.plateEngraving}>
     <path d="M9 289V105Q9 51 120 8Q231 51 231 105V289Z M17 280V106Q17 57 120 17Q223 57 223 106V280Z M27 270V108Q27 65 120 28Q213 65 213 108V270Z"/>
     <path d="M40 262V113Q40 79 120 47Q200 79 200 113V262M50 252V116Q50 86 120 59Q190 86 190 116V252"/>
     <path d="M40 124H200M40 237H200M120 59V116M120 238V262M87 75L120 102L153 75M120 69L132 84L120 99L108 84Z"/>
     <path d="M27 270L9 289M213 270L231 289M17 279H223M31 112V259M209 112V259"/>
     <path d="M64 245L78 256L92 245M148 245L162 256L176 245"/>
   </svg>
   <span>{Array.from(title.trim())[0]?.toLocaleUpperCase() || ""}</span>
 </div>;
}

export function DefaultStoryPresentation({story}:{story:Story}){
 const first=story.chapters[0];
 const institutional=usesArchiveLandingIdentity(story.visuals);
 return <header className={styles.hero} data-story-folio="">
  {story.assets.heroImageUrl&&<img className={styles.heroImage} src={story.assets.heroImageUrl} alt="" decoding="async"/>}
  <div className={styles.heroShade} aria-hidden="true"/>
  {institutional?<><div className={styles.folioPattern} aria-hidden="true"/><HeroEngravings/></>:<div className={styles.frame} aria-hidden="true"/>}
  <div className={styles.heroInner}>
   <div className={styles.coverStage}>
    {story.assets.coverImageUrl?<img className={styles.cover} src={story.assets.coverImageUrl} alt={`Portada de ${story.title}`} decoding="async"/>:<Bookplate title={story.title}/>}
   </div>
   <div className={styles.copy}>
    <div className={styles.meta}><span className={styles.status}><i aria-hidden="true"/>{getStoryStatusLabel(story.profile.status)}</span><span>{story.profile.language.toUpperCase()}</span>{story.profile.contentRating&&<span>{story.profile.contentRating}</span>}</div>
    {story.assets.logoImageUrl&&<img className={styles.logo} src={story.assets.logoImageUrl} alt="" decoding="async"/>}
    <h1>{story.title}</h1>
    {story.profile.subtitle&&<p className={styles.subtitle}>{story.profile.subtitle}</p>}
    {story.profile.authorName&&<p className={styles.author}>Por {story.profile.authorName}</p>}
    {institutional?<EngravedRule className={styles.folioRule}/>:<div className={styles.rule} aria-hidden="true"><span/><i/><span/></div>}
    {story.description.trim()&&<p className={styles.description}>{story.description}</p>}
    {story.profile.genres.length>0&&<ul className={styles.genres} aria-label="Géneros">{story.profile.genres.map(genre=><li key={genre}>{genre}</li>)}</ul>}
    {story.profile.tags.length>0&&<p className={styles.tags}>{story.profile.tags.map(tag=><span key={tag}>#{tag}</span>)}</p>}
    <div className={styles.heroActions}>
      <span className={styles.count}>{story.chapters.length} {story.chapters.length===1?"capítulo publicado":"capítulos publicados"}</span>
      {first&&<Link className={styles.readAction} href={`/stories/${encodeURIComponent(story.slug)}/chapters/${encodeURIComponent(first.slug)}`}>Comenzar lectura <span aria-hidden="true">→</span></Link>}
    </div>
   </div>
  </div>
 </header>;
}
