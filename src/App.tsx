import {useCallback, useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import type {NavItem} from './config/links';
import {AboutPage} from './pages/AboutPage';
import {HomePage} from './pages/HomePage';

function resolveRouteFromLocation(): NavItem['id'] {
  if (typeof window === 'undefined') {
    return 'home';
  }
  const pathname = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.replace('#', '').toLowerCase();

  if (pathname === '/about' || hash === 'about') {
    return 'about';
  }
  if (pathname === '/tools' || pathname === '/our-tools' || hash === 'tools' || hash === 'our-tools') {
    return 'tools';
  }
  return 'home';
}

export default function App() {
  const [activeNav, setActiveNav] = useState<NavItem['id']>(resolveRouteFromLocation);

  const isAboutPage = activeNav === 'about';

  const scrollToHomeSection = useCallback((sectionId: 'home' | 'tools') => {
    requestAnimationFrame(() => {
      if (sectionId === 'home') {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      const targetElement = document.getElementById(sectionId);
      if (targetElement) {
        targetElement.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  }, []);

  const navigate = useCallback(
    (id: NavItem['id']) => {
      const wasAboutPage = activeNav === 'about';
      setActiveNav(id);

      if (id === 'about') {
        if (window.location.pathname !== '/about') {
          window.history.pushState({page: 'about'}, '', '/about');
        }
        window.scrollTo({top: 0, behavior: 'auto'});
        return;
      }

      const targetUrl = id === 'tools' ? '/#tools' : '/';
      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({page: id}, '', targetUrl);
      }

      if (wasAboutPage) {
        setTimeout(() => {
          scrollToHomeSection(id);
        }, 40);
      } else {
        scrollToHomeSection(id);
      }
    },
    [activeNav, scrollToHomeSection],
  );

  useEffect(() => {
    document.title = isAboutPage
      ? 'About — Mjuk Collective'
      : 'Mjuk Collective — Thoughtful digital tools for everyday life';
  }, [isAboutPage]);

  useEffect(() => {
    const initial = resolveRouteFromLocation();
    if (initial === 'tools') {
      scrollToHomeSection('tools');
    } else if (initial === 'about') {
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  }, [scrollToHomeSection]);

  useEffect(() => {
    const handleRouteChange = () => {
      const next = resolveRouteFromLocation();
      setActiveNav(next);
      if (next === 'about') {
        window.scrollTo({top: 0, behavior: 'auto'});
      } else if (next === 'tools') {
        setTimeout(() => scrollToHomeSection('tools'), 40);
      } else {
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
    };

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, [scrollToHomeSection]);

  useEffect(() => {
    if (isAboutPage) {
      return;
    }

    const sectionIds: Array<'home' | 'tools'> = ['home', 'tools'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as 'home' | 'tools';
          setActiveNav(id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isAboutPage]);

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-earth focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>

      <Header activeSection={activeNav} onNavigate={navigate} />
      {isAboutPage ? (
        <AboutPage onNavigate={navigate} />
      ) : (
        <HomePage onNavigate={navigate} />
      )}
      <Footer onNavigate={navigate} />
    </div>
  );
}
