import type { StorySummary } from "@/lib/stories";
import { StoryCard } from "./StoryCard";
import styles from "@/components/home/Home.module.css";
export function ArchiveStoryGrid({stories}:{stories:StorySummary[]}){
 return <div className={styles.grid}>{stories.map((story)=><div className={styles.archiveEntry} key={story.slug}>
 <div className={styles.entryCap} aria-hidden="true"><span>❦</span><span>OBRA DEL ARCHIVO</span><span>❦</span></div>
 <StoryCard story={story}/>
 <div className={styles.entryFoot} aria-hidden="true"><span/>◆<span/></div>
 </div>)}</div>;
}
