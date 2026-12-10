import { lazy, Suspense } from "react";
import styles from "./Home.module.css";

const Globe = lazy(() => import("../components/Globe"));

export default function Home() {
    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <span className={styles.brand}>CAELO LIBRE</span>
                <span className={styles.headerNote}>A view of our world</span>
            </header>

            <section className={styles.content}>
                <p className={styles.eyebrow}>One planet, many perspectives</p>
                <h1 className={styles.title}>Earth, in motion.</h1>
                <p className={styles.subtitle}>
                    Spin the globe and explore our world from a different angle.
                </p>
                <div className={styles.globeFrame}>
                    <Suspense fallback={<p className={styles.loading}>Loading globe...</p>}>
                        <Globe />
                    </Suspense>
                </div>
                <p className={styles.interactionHint}>
                    <span className={styles.hintDot} aria-hidden="true" />
                    Drag to rotate <span aria-hidden="true">·</span> Scroll or pinch to zoom
                </p>
            </section>

            <footer className={styles.footer}>Explore without boundaries</footer>
        </main>
    );
}