import { MapPin, Clock, ArrowRight, Star, ExternalLink } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#111D10] text-neutral-300 border-t-4 border-[#2F6B26] pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand & NAP */}
          <div className="lg:col-span-3">
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              aria-label={SITE_INFO.brandName}
              className="inline-block font-display font-extrabold text-xl text-white tracking-tight mb-3"
            >
              {SITE_INFO.brandName}
            </a>
            <p className="text-sm leading-relaxed text-neutral-400 mb-5">
              {SITE_INFO.slogan}
            </p>
            <div className="space-y-3 text-sm">
              <p className="flex items-start gap-2.5 text-neutral-200">
                <MapPin className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                <span>
                  {SITE_INFO.streetAddress}
                  <br />
                  {SITE_INFO.postalCode} {SITE_INFO.city}
                </span>
              </p>
              <p className="flex items-start gap-2.5 text-neutral-400">
                <Clock className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                <span className="tabular-nums">{SITE_INFO.hoursDetail}</span>
              </p>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white font-semibold hover:text-[#A3E635] transition-colors tabular-nums"
              >
                <Star className="w-4 h-4 text-[#84CC16] fill-[#84CC16] shrink-0" />
                <span>
                  {SITE_INFO.googleRating}/5 · {SITE_INFO.googleReviewCount} avis Google
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-white text-base mb-4">
              Nos prestations
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/entretien-jardin" onClick={(e) => linkClick(e, '/entretien-jardin')} className="hover:text-white transition-colors">
                  Entretien de jardin
                </a>
              </li>
              <li>
                <a href="/entretien-jardin" onClick={(e) => linkClick(e, '/entretien-jardin')} className="hover:text-white transition-colors">
                  Taille de haies et arbustes
                </a>
              </li>
              <li>
                <a href="/entretien-jardin" onClick={(e) => linkClick(e, '/entretien-jardin')} className="hover:text-white transition-colors">
                  Évacuation déchets verts
                </a>
              </li>
              <li className="pt-2 border-t border-white/10">
                <a href="/creation-amenagement" onClick={(e) => linkClick(e, '/creation-amenagement')} className="hover:text-white transition-colors">
                  Création et plantations
                </a>
              </li>
              <li>
                <a href="/creation-amenagement" onClick={(e) => linkClick(e, '/creation-amenagement')} className="hover:text-white transition-colors">
                  Engazonnement
                </a>
              </li>
              <li>
                <a href="/creation-amenagement" onClick={(e) => linkClick(e, '/creation-amenagement')} className="hover:text-white transition-colors">
                  Devis et conseil sur place
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: SEO Cities Mesh (all 18 towns) */}
          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-white text-base mb-4">
              Paysagiste autour de Marcoussis (91)
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {CITIES.map((city) => (
                <li key={city.slug}>
                  <a
                    href={city.route}
                    onClick={(e) => linkClick(e, city.route)}
                    className="inline-flex items-baseline gap-1.5 text-neutral-300 hover:text-[#A3E635] transition-colors"
                  >
                    <span>Paysagiste {city.name}</span>
                    <span className="text-neutral-500 text-xs tabular-nums">({city.postalCode})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Navigation & CTA */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-white text-base mb-4">
              Devis gratuit &amp; contact
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4">
              Visite sur place et devis détaillé gratuit à Marcoussis et dans les communes voisines de l’Essonne (91).
            </p>
            <div className="space-y-2.5">
              <a
                href="/contact-devis"
                onClick={(e) => linkClick(e, '/contact-devis')}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#2F6B26] hover:bg-[#3F8A32] text-white text-sm font-bold rounded transition-colors"
              >
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white/10 hover:bg-white/15 text-white text-sm font-semibold rounded transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#84CC16]" />
                {SITE_INFO.phoneLabel}
              </a>
            </div>
            <ul className="mt-6 space-y-1.5 text-xs text-neutral-400">
              <li>
                <a href="/realisations" onClick={(e) => linkClick(e, '/realisations')} className="hover:text-white transition-colors">
                  Galerie de réalisations
                </a>
              </li>
              <li>
                <a href="/zone-intervention" onClick={(e) => linkClick(e, '/zone-intervention')} className="hover:text-white transition-colors">
                  Carte de la zone d’intervention (91)
                </a>
              </li>
              <li>
                <a href="/mentions-legales" onClick={(e) => linkClick(e, '/mentions-legales')} className="hover:text-white transition-colors">
                  Mentions légales &amp; confidentialité
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {SITE_INFO.brandName} · {SITE_INFO.city} ({SITE_INFO.postalCode}) — {SITE_INFO.department}.
          </p>
          <p>{SITE_INFO.addressNote}</p>
        </div>
      </div>
    </footer>
  );
}
