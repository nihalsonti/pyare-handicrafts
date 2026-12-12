import { useEffect, useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PAGE_PATHS, PAGE_SEO, PageId, SITE_DOMAIN } from './data/siteInfo';
import { BranchesPage } from './pages/BranchesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { WholesalePage } from './pages/WholesalePage';

function parseLocationToPage(): PageId {
  if (typeof window === 'undefined') return 'home';

  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/products' || path === '/products.html') return 'products';
  if (path === '/wholesale' || path === '/wholesale.html') return 'wholesale';
  if (path === '/branches' || path === '/branches.html') return 'branches';
  if (path === '/contact' || path === '/contact.html') return 'contact';

  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (
    hash === 'products' ||
    hash === 'wholesale' ||
    hash === 'branches' ||
    hash === 'contact'
  ) {
    return hash;
  }

  return 'home';
}

function parseInitialCategory(): string {
  if (typeof window === 'undefined') return 'All';
  const params = new URLSearchParams(window.location.search);
  return params.get('category') || 'All';
}

interface AppProps {
  initialPage?: PageId;
  initialCategory?: string;
}

export default function App({ initialPage, initialCategory }: AppProps) {
  const [activePage, setActivePage] = useState<PageId>(
    () => initialPage ?? parseLocationToPage()
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    () => initialCategory ?? parseInitialCategory()
  );

  useEffect(() => {
    const onPopState = () => {
      setActivePage(parseLocationToPage());
      setSelectedCategory(parseInitialCategory());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[activePage];
    const canonicalUrl = `${SITE_DOMAIN}${PAGE_PATHS[activePage]}`;

    document.title = seo.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', canonicalUrl);
    }
  }, [activePage]);

  const handleNavigate = (page: PageId, categoryFilter?: string) => {
    const nextCategory = categoryFilter ?? (page === 'products' ? selectedCategory : 'All');
    if (categoryFilter !== undefined) {
      setSelectedCategory(categoryFilter);
    }
    setActivePage(page);

    const basePath = PAGE_PATHS[page];
    const nextUrl =
      page === 'products' && nextCategory !== 'All'
        ? `${basePath}?category=${encodeURIComponent(nextCategory)}`
        : basePath;

    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    const nextUrl =
      cat === 'All'
        ? PAGE_PATHS.products
        : `${PAGE_PATHS.products}?category=${encodeURIComponent(cat)}`;
    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#111111]">
      <Header activePage={activePage} onNavigate={(page) => handleNavigate(page)} />

      <main className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'products' && (
          <ProductsPage
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            onNavigate={(page) => handleNavigate(page)}
          />
        )}
        {activePage === 'wholesale' && <WholesalePage />}
        {activePage === 'branches' && <BranchesPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={(page) => handleNavigate(page)} />
      <FloatingWhatsApp />
    </div>
  );
}
