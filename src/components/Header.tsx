import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {NAVIGATION_ITEMS, type NavItem} from '../config/links';
import {Wordmark} from './Wordmark';

interface HeaderProps {
  activeSection: NavItem['id'];
  onNavigate: (id: NavItem['id']) => void;
}

export function Header({activeSection, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: NavItem['id'],
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 sm:h-[72px] lg:px-10">
        <a
          href="/"
          onClick={(event) => handleNavClick(event, 'home')}
          aria-label="Mjuk Collective — Home"
          className="whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80"
        >
          <Wordmark variant="inline" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-normal whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-px bg-earth transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-ink transition-colors duration-200 hover:text-earth md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-rule bg-paper px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-rule/70">
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[48px] items-center justify-between py-2 text-base transition-colors duration-200 ${
                      isActive
                        ? 'font-medium text-ink'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-px w-5 bg-earth" aria-hidden="true" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
