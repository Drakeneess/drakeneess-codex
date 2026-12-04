import { getStoryCatalogState } from "@/lib/stories";
import { StoryCatalog } from "@/components/story/StoryCatalog";
import { StoryCatalogUnavailable } from "@/components/story/StoryCatalogUnavailable";
import { LibraryShell } from "@/components/layout/LibraryShell";
import styles from "@/components/home/Home.module.css";
export const dynamic = "force-dynamic";
export default async function StoriesPage(){
 const {stories,unavailable}=await getStoryCatalogState();
 return <LibraryShell><main className={styles.home}><section className={styles.library} style={{marginTop:"2rem"}}><div className={styles.heading}><div><p className={styles.eyebrow}>II / Índice de obras</p><h1 className="codex-serif mt-2 text-4xl sm:text-6xl">Biblioteca de mundos</h1><p className="mt-4 max-w-2xl text-[var(--codex-muted)] leading-7">Explora cada universo a través de su identidad narrativa.</p></div></div>{unavailable?<StoryCatalogUnavailable/>:<StoryCatalog stories={stories}/>}</section></main></LibraryShell>;
}
