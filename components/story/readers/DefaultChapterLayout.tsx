import type {ReaderDesign} from "@/lib/reader-design";
import Link from "next/link";
import { CodexReturnLink } from "@/components/layout/CodexReturnLink";
import { EngravedRule } from "@/components/home/HeroEngravings";
import { usesArchiveLandingIdentity } from "@/lib/story-profile";
import type { StoryChapter, StorySummary } from "@/lib/stories";

type DefaultChapterLayoutProps={story:StorySummary;chapter:StoryChapter;design?:ReaderDesign;children:React.ReactNode};

export function DefaultChapterLayout({story,chapter,design,children}:DefaultChapterLayoutProps){
 const institutional=!design&&usesArchiveLandingIdentity(story.visuals);
 const separator=design?.separator??'inherit';
 const rule=(className:string)=>separator==='ornate'||(separator==='inherit'&&institutional)?<EngravedRule className={className}/>:separator==='diamond'||separator==='line'?<div className={className+' reader-simple-rule'} data-separator={separator} aria-hidden="true"><span/></div>:null;
 return <article className="reader-shell mx-auto grid w-full max-w-7xl overflow-hidden">
   <aside className="reader-rail">
     <nav className="reader-local-nav" aria-label="Navegación de lectura">
       <CodexReturnLink variant="reader"/>
       <Link href={`/stories/${encodeURIComponent(story.slug)}`} className="reader-story-back">← Volver a {story.title}</Link>
     </nav>
     <div className="reader-rail-meta">
       {rule("reader-engraved-rule")}
       <p className="reader-kicker">Historia</p>
       <p className="reader-story-title">{story.title}</p>
       <div className="reader-rail-rule"/>
       <p className="reader-kicker">Capítulo</p>
       <p className="reader-chapter-number">{String(chapter.number).padStart(2,"0")}</p>
       {chapter.title&&<p className="reader-chapter-title">{chapter.title}</p>}
       {rule("reader-engraved-rule")}
     </div>
   </aside>
   <section className="reader-reading-area min-h-0" aria-label="Lectura del capítulo">
     <header className="reader-shell-header">
       <div className="reader-prose-column"><p className="reader-kicker">{story.title} <span aria-hidden="true">/</span> Capítulo {chapter.number}</p>{chapter.title&&<p className="reader-mobile-title">{chapter.title}</p>}</div>
     </header>
     <div className="story-reader reader-scroll story-body-font" tabIndex={0} aria-label={`Texto de ${chapter.title || "capítulo "+chapter.number}`}>
       <div className="reader-prose-column reader-manuscript">
         {rule("reader-page-rule")}
         {children}
         {rule("reader-page-rule reader-end-rule")}
       </div>
     </div>
   </section>
 </article>;
}
