import {NAVIGATION_ITEMS, type NavItem} from '../config/links';
import {FOOTER_CONTENT} from '../data/content';
import {Wordmark} from './Wordmark';

interface FooterProps {
  onNavigate: (id: NavItem['id']) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: NavItem['id'],
  ) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="bg-cream-soft">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-10">
        <div className="flex flex-col justify-between gap-10 border-b border-rule pb-12 sm:flex-row sm:items-end">
          <div>
            <a
              href="/"
              onClick={(event) => handleNavClick(event, 'home')}
              aria-label="Mjuk Collective — Back to top"
              className="inline-block transition-opacity duration-200 hover:opacity-80"
            >
              <Wordmark variant="stacked" />
            </a>
            <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-ink-muted">
              {FOOTER_CONTENT.tagline}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item.id)}
                    className="font-sans text-sm text-ink-muted transition-colors duration-200 hover:text-ink whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; {currentYear} Mjuk Collective
          </p>
          <p className="font-serif text-sm italic text-earth">
            {FOOTER_CONTENT.discreetNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
