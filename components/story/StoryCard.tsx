import Link from "next/link";
import type { CSSProperties } from "react";
import type { StorySummary } from "@/lib/stories";
import { getStoryOrnament, getStoryStatusLabel, getStoryCardVisualStyle, normalizeStoryCardDesign, usesArchiveCardFallback } from "@/lib/story-profile";
import styles from "./StoryCard.module.css";
import { ArchiveFallbackCard } from "./ArchiveFallbackCard";
import { StoryCardGridView } from "./StoryCardGridView";
type CardStyle = CSSProperties & {"--card-radius":string;"--card-image-opacity":number;"--card-align":string};
export function StoryCard({story}:{story:StorySummary}){
 if(usesArchiveCardFallback(story.visuals))return <ArchiveFallbackCard story={story}/>;
 const design=normalizeStoryCardDesign(story.visuals.cardDesign);
 const image=design.image==="hero"?story.assets.heroImageUrl:design.image==="cover"?story.assets.coverImageUrl:null;
 const style:CardStyle={...getStoryCardVisualStyle(story.visuals),"--card-radius":design.radius+"px","--card-image-opacity":design.imageOpacity,"--card-align":design.alignment};
 const ornament=getStoryOrnament(story.visuals.ornamentKey);
 return <article className={styles.host}><Link href={`/stories/${encodeURIComponent(story.slug)}`} aria-label={`Abrir ${story.title}`} className={`${styles.card} ${styles[design.composition]}`} data-card-origin="writer" data-has-image={Boolean(image)} data-texture={story.visuals.textureKey??"none"} style={style}>
 {design.composition==="custom"&&design.grid?<StoryCardGridView grid={design.grid} imageOpacity={design.imageOpacity} values={{art:image??undefined,logo:design.showLogo?story.assets.logoImageUrl??undefined:undefined,title:story.title,subtitle:story.profile.subtitle,description:design.showDescription?story.description:undefined,metadata:design.showMetadata?[getStoryStatusLabel(story.profile.status),story.profile.authorName,story.chapterCount+" capítulos"].filter(Boolean).join(" · "):undefined,genres:design.showMetadata?story.profile.genres.join(" · "):undefined,action:design.actionLabel+" →",ornament:ornament||undefined}}/>:<>
 {image && <div className={styles.art}><img src={image} alt="" loading="lazy" decoding="async"/></div>}
 <div className={styles.copy}>
 {design.showMetadata&&<div className={styles.meta}><span>{getStoryStatusLabel(story.profile.status)}</span>{ornament&&<span aria-hidden="true">{ornament}</span>}</div>}
 <div className={styles.titleGroup}>
 {design.showLogo&&story.assets.logoImageUrl&&<img className={styles.logo} src={story.assets.logoImageUrl} alt="" loading="lazy" decoding="async"/>}
 <h2>{story.title}</h2>{story.profile.subtitle&&<p className={styles.subtitle}>{story.profile.subtitle}</p>}
 {design.showDescription&&story.description&&<p className={styles.description}>{story.description}</p>}
 {design.showMetadata&&story.profile.genres.length>0&&<p className={styles.genres}>{story.profile.genres.slice(0,3).join(" · ")}</p>}
 </div>
 <div className={styles.bottom}>{design.showMetadata&&<span>{story.chapterCount} {story.chapterCount===1?"capítulo":"capítulos"}{story.profile.authorName?" · "+story.profile.authorName:""}</span>}<span className={styles.action}>{design.actionLabel} <span aria-hidden="true">→</span></span></div>
 </div></>}</Link></article>;
}
