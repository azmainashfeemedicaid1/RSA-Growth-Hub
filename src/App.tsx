import {useEffect, useState} from 'react';
import {NAV_ITEMS, PageId} from './data/siteContent';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {ServicesPage} from './pages/ServicesPage';
import {HowItWorksPage} from './pages/HowItWorksPage';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';

const VALID_PAGES = new Set<PageId>(['home', 'services', 'how-it-works', 'about', 'contact']);

function parseHash(): {page: PageId; anchor?: string} {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return {page: 'home'};
  const [pagePart, anchorPart] = raw.split('/');
  if (VALID_PAGES.has(pagePart as PageId)) {
    return {page: pagePart as PageId, anchor: anchorPart};
  }
  return {page: 'home'};
}

export default function App() {
  const [{page, anchor}, setRoute] = useState<{page: PageId; anchor?: string}>(() =>
    parseHash(),
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update SEO metadata (title + description) on route change
  useEffect(() => {
    const meta = NAV_ITEMS.find((item) => item.id === page);
    if (meta) {
      document.title = meta.title;
      const descTag = document.querySelector('meta[name="description"]');
      if (descTag) {
        descTag.setAttribute('content', meta.description);
      }
    }

    if (anchor) {
      const timer = setTimeout(() => {
        const target = document.getElementById(anchor);
        if (target) {
          target.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      }, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo({top: 0, behavior: 'auto'});
  }, [page, anchor]);

  const handleNavigate = (nextPage: PageId, anchorId?: string) => {
    const nextHash = anchorId ? `#${nextPage}/${anchorId}` : `#${nextPage}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({page: nextPage, anchor: anchorId});
      if (!anchorId) {
        window.scrollTo({top: 0, behavior: 'smooth'});
      } else {
        const target = document.getElementById(anchorId);
        if (target) {
          target.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      <Navbar currentPage={page} onNavigate={handleNavigate} />

      <main className="flex-1">
        {page === 'home' && <HomePage onNavigate={handleNavigate} />}
        {page === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {page === 'how-it-works' && <HowItWorksPage onNavigate={handleNavigate} />}
        {page === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {page === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
