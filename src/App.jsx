import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { articleData } from './data/article';
import TextureOverlay from './components/TextureOverlay';
import ReadingProgress from './components/ReadingProgress';
import TopBar from './components/TopBar';
import Hero from './components/Hero';
import Article from './components/Article';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      ScrollTrigger.update();
      requestAnimationFrame(raf);
    }
    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <TextureOverlay />
      <ReadingProgress />
      <TopBar />

      <main style={{ paddingTop: '56px' }}>
        <Hero hero={articleData.hero} sections={articleData.sections} />
        <Article sections={articleData.sections} />
      </main>

      <Footer />

      <BackToTop />
    </>
  );
}
