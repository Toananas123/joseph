import { useState, useEffect } from 'react';
import { Menu, X, MapPin, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  overlay?: boolean;
}

const NAV_ITEMS = [
  { label: 'Accueil', route: '/' },
  { label: 'Entretien', route: '/entretien-jardin' },
  { label: 'Création', route: '/creation-amenagement' },
  { label: 'Réalisations', route: '/realisations' },
  { label: 'Villes (91)', route: '/zone-intervention' },
];

export function Header({ currentRoute, onNavigate, overlay = false }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (route: string) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const isCityRoute = CITIES.some((c) => c.route === currentRoute);
  const transparentMode = overlay && !scrolled && !mobileOpen;

  return (
    <header
      className={`z-40 w-full transition-colors duration-200 ${
        overlay ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } ${
        transparentMode
          ? 'bg-transparent text-white border-b border-white/15'
          : 'bg-[#132212]/95 backdrop-blur-sm text-white border-b border-[#3F8A32]/70 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          aria-label={SITE_INFO.brandName}
          className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded"
        >
          {SITE_INFO.brandName}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => {
            const active =
              currentRoute === item.route || (item.route === '/zone-intervention' && isCityRoute);
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded ${
                  active ? 'text-white' : 'text-neutral-200 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#84CC16]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact-devis"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact-devis');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#2F6B26] hover:bg-[#3F8A32] active:bg-[#24541D] text-white text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Devis gratuit
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#132212] border-t border-white/10 px-4 pt-3 pb-6 animate-reveal max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col divide-y divide-white/10" aria-label="Menu mobile">
            {NAV_ITEMS.map((item) => {
              const active =
                currentRoute === item.route || (item.route === '/zone-intervention' && isCityRoute);
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.route);
                  }}
                  className={`py-3.5 text-base font-medium flex items-center justify-between ${
                    active ? 'text-[#A3E635]' : 'text-neutral-100'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-60" />
                </a>
              );
            })}
            <a
              href="/contact-devis"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/contact-devis');
              }}
              className="py-3.5 text-base font-medium text-[#A3E635] flex items-center justify-between"
            >
              <span>Demander un devis gratuit</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </nav>

          <div className="mt-5 pt-4 border-t border-white/10">
            <p className="text-xs font-medium text-neutral-300 mb-2.5">
              Villes d’intervention autour de Marcoussis (91)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CITIES.map((city) => (
                <a
                  key={city.slug}
                  href={city.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(city.route);
                  }}
                  className={`text-sm py-2 px-3 rounded-sm bg-white/5 hover:bg-[#2F6B26] transition-colors truncate ${
                    currentRoute === city.route ? 'bg-[#2F6B26] text-white font-medium' : 'text-neutral-200'
                  }`}
                >
                  {city.name}
                </a>
              ))}
            </div>

            <a
              href={SITE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#2F6B26] hover:bg-[#3F8A32] text-white font-medium rounded-sm text-sm"
            >
              <MapPin className="w-4 h-4" />
              {SITE_INFO.phoneLabel}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
