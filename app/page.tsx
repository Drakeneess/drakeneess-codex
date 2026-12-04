import { getStoryCatalogState } from "@/lib/stories";
import { StoryCard } from "@/components/story/StoryCard";
import { StoryCatalogUnavailable } from "@/components/story/StoryCatalogUnavailable";
import { CodexHeroInteractive } from "@/components/home/CodexHeroInteractive";
import { LibraryShell } from "@/components/layout/LibraryShell";
import Link from "next/link";
import styles from "@/components/home/Home.module.css";
export const dynamic = "force-dynamic";
export default async function HomePage(){
 const {stories,unavailable}=await getStoryCatalogState();
 return <LibraryShell><main className={styles.home}>
 <CodexHeroInteractive storyCount={unavailable?"—":String(stories.length).padStart(2,"0")} archiveAvailable={!unavailable}/>
 <section className={styles.library}><div className={styles.heading}><div><p className={styles.eyebrow}>I / Colección pública</p><h2>Historias del archivo</h2></div><Link href="/stories" className={styles.textLink}>Explorar biblioteca →</Link></div>
 {unavailable?<StoryCatalogUnavailable/>:stories.length?<div className={styles.grid}>{stories.slice(0,6).map(story=><StoryCard key={story.slug} story={story}/>)}</div>:<p>No hay obras publicadas todavía.</p>}</section>
 </main></LibraryShell>;
}
