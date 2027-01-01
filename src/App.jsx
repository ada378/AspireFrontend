import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { wakeBackend } from './config/api';
import { isNewYearSeason } from './data/newYear';
import Seo from './components/Seo';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import WelcomePopup from './components/WelcomePopup';
import PageLoader from './components/PageLoader';
import SparkleCursor from './components/SparkleCursor';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import DigitalCatalogue from './pages/DigitalCatalogue';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import ServiceDetail from './pages/ServiceDetail';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import PrivacyPolicy from './pages/PrivacyPolicy';
import NotFound from './pages/NotFound';

// Visitors never need the admin code, so it loads only on /admin
const Admin = lazy(() => import('./pages/Admin'));
// Downloaded only in New Year week (dates in data/newYear.js)
const NewYear = lazy(() => import('./components/NewYear'));

// Runs `task` once the page has finished loading
function afterLoad(task) {
  if (document.readyState === 'complete') {
    task();
    return undefined;
  }
  window.addEventListener('load', task, { once: true });
  return () => window.removeEventListener('load', task);
}

// Scroll to top on every route navigation
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();

  const [festive, setFestive] = useState(false);

  // The first page must be visible at once; only later page changes fade in
  const firstPath = useRef(pathname);
  const navigated = useRef(false);
  if (pathname !== firstPath.current) navigated.current = true;

  // Extras wait until the page itself has loaded
  useEffect(() => afterLoad(() => {
    wakeBackend();
    setFestive(isNewYearSeason());
  }), []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-brand-blue selection:text-white">
      <Seo />
      <SparkleCursor />
      <PageLoader />
      <ScrollToTop />
      <Navbar />
      <main key={pathname} className={`flex-1 ${navigated.current ? 'animate-fadeInUp' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/catalogue" element={<DigitalCatalogue />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <WelcomePopup />
      {festive && pathname !== '/admin' && <Suspense fallback={null}><NewYear /></Suspense>}
    </div>
  );
}
