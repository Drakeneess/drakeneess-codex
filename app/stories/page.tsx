import { getStoryCatalogState } from "@/lib/stories";
import { StoryCatalog } from "@/components/story/StoryCatalog";
import { StoryCatalogUnavailable } from "@/components/story/StoryCatalogUnavailable";
import { LibraryShell } from "@/components/layout/LibraryShell";
import { ArchiveSection } from "@/components/home/ArchiveSection";
import styles from "@/components/home/Home.module.css";
export const dynamic = "force-dynamic";
export default async function StoriesPage(){
 const {stories,unavailable}=await getStoryCatalogState();
 return <LibraryShell><main className={styles.home}><ArchiveSection as="h1" index="II / Índice de obras" title="Biblioteca de mundos" description="Explora cada universo a través de su identidad narrativa.">{unavailable?<StoryCatalogUnavailable/>:<StoryCatalog stories={stories}/>}</ArchiveSection></main></LibraryShell>;
}
