import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './sections/Footer';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { ProjectDetail } from './pages/ProjectDetail';
import { pageMetadata } from './seo';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const meta = pageMetadata(pathname);
    document.title = meta.title;
    const values: Record<string, string> = {
      description: meta.description, robots: meta.found ? 'index,follow' : 'noindex,follow',
      'og:title': meta.title, 'og:description': meta.description, 'og:url': meta.url,
      'og:image': meta.image, 'og:image:alt': meta.imageAlt,
      'twitter:title': meta.title, 'twitter:description': meta.description,
      'twitter:image': meta.image, 'twitter:image:alt': meta.imageAlt,
    };
    for (const [name, content] of Object.entries(values)) {
      document.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.setAttribute('content', content);
    }
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', meta.url);
    if (hash) document.querySelector(hash)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[900px]" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-[-300px] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[120px] dark:bg-indigo-600/20"
        aria-hidden
      />
      <ScrollToTop />
      <Navbar />
      <main className="relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
