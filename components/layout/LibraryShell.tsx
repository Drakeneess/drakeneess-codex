import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import styles from "./LibraryShell.module.css";
export function LibraryShell({ children }: { children: React.ReactNode }) {
  return <div className={styles.shell}><Navbar />{children}<Footer /></div>;
}
