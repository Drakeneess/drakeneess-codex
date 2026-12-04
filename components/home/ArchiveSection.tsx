import type { ReactNode } from "react";
import { EngravedRule } from "./HeroEngravings";
import styles from "./Home.module.css";
export function ArchiveSection({index,title,description,action,as="h2",children}:{index:string;title:string;description?:string;action?:ReactNode;as?:"h1"|"h2";children:ReactNode}){
 const Heading=as;
 return <section className={styles.library} aria-label={title}>
  <div className={styles.libraryCrown} aria-hidden="true"><EngravedRule className={styles.libraryRule}/></div>
  <div className={styles.heading}><div><p className={styles.eyebrow}>{index}</p><Heading>{title}</Heading>{description&&<p className={styles.sectionDescription}>{description}</p>}</div>{action}</div>
  {children}
  <div className={styles.libraryEnd} aria-hidden="true">◆</div>
 </section>;
}
