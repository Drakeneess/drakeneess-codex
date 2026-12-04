import { getStoryCatalogState } from "@/lib/stories";
import { ArchiveStoryGrid } from "@/components/story/ArchiveStoryGrid";
import { StoryCatalogUnavailable } from "@/components/story/StoryCatalogUnavailable";
import { CodexHeroInteractive } from "@/components/home/CodexHeroInteractive";
import { ArchiveSection } from "@/components/home/ArchiveSection";
import { LibraryShell } from "@/components/layout/LibraryShell";
import Link from "next/link";
import styles from "@/components/home/Home.module.css";
export const dynamic = "force-dynamic";
export default async function HomePage(){
 const {stories,unavailable}=await getStoryCatalogState();
 return <LibraryShell><main className={styles.home}>
 <CodexHeroInteractive storyCount={unavailable?"—":String(stories.length).padStart(2,"0")} archiveAvailable={!unavailable}/>
 <ArchiveSection index="I / Colección pública" title="Historias del archivo" description="Cada obra es una entrada a un mundo distinto. Recorre los registros de la colección." action={<Link href="/stories" className={styles.archiveAction}>Explorar biblioteca <span aria-hidden="true">→</span></Link>}>
 {unavailable?<StoryCatalogUnavailable/>:stories.length?<ArchiveStoryGrid stories={stories.slice(0,6)}/>:<p className={styles.empty}>No hay obras publicadas todavía.</p>}
 </ArchiveSection>
 </main></LibraryShell>;
}
