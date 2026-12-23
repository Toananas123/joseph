import { Home as HomeIcon, ChevronRight, ArrowRight, MapPin } from 'lucide-react';
import { CITIES } from '../data/citiesData';
import { SITE_INFO } from '../data/siteData';
import { InteractiveZoneMap } from '../components/InteractiveZoneMap';

interface ServiceAreaPageProps {
  onNavigate: (route: string) => void;
}

export function ServiceAreaPage({ onNavigate }: ServiceAreaPageProps) {
  return (
    <div>
      <section className="bg-[#111D10] text-white border-b-4 border-[#2F6B26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white inline-flex items-center gap-1"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              Accueil
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-[#A3E635] font-semibold">Zone d’intervention</span>
          </nav>

          <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Paysagiste à Marcoussis et dans les {CITIES.length - 1} communes voisines
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Basé au {SITE_INFO.streetAddress} à Marcoussis ({SITE_INFO.postalCode}), Joseph paysagiste JD intervient dans tout le secteur de l’Essonne (91) pour l’entretien de jardin, la taille de haies, les plantations et l’engazonnement.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveZoneMap onNavigate={onNavigate} />
        </div>
      </section>

      <section className="py-14 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-bold text-[#2F6B26] mb-1.5">Pages locales dédiées</p>
            <h2 className="font-display font-bold text-3xl text-neutral-900">
              Toutes les villes desservies autour de Marcoussis (91)
            </h2>
            <p className="text-sm text-neutral-600 mt-2">
              Cliquez sur votre commune pour consulter la page locale dédiée (prestations, quartiers, questions fréquentes et devis pré-rempli).
            </p>
          </div>

          <div className="overflow-x-auto border border-neutral-200 rounded-lg">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-[#111D10] text-white">
                <tr>
                  <th className="py-3.5 px-4 font-display font-bold">Commune</th>
                  <th className="py-3.5 px-4 font-display font-bold">Code postal</th>
                  <th className="py-3.5 px-4 font-display font-bold">Distance / Temps</th>
                  <th className="py-3.5 px-4 font-display font-bold">Recherches locales</th>
                  <th className="py-3.5 px-4 font-display font-bold text-right">Page</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 bg-white">
                {CITIES.map((city) => (
                  <tr key={city.slug} className="hover:bg-[#F4F8F1] transition-colors">
                    <td className="py-3.5 px-4 font-bold text-neutral-900 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#2F6B26] shrink-0" />
                        {city.name}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 tabular-nums text-neutral-700">{city.postalCode}</td>
                    <td className="py-3.5 px-4 tabular-nums text-neutral-600 whitespace-nowrap">
                      {city.distanceFromBase} · {city.driveTime}
                    </td>
                    <td className="py-3.5 px-4 text-neutral-600 text-xs max-w-xs">
                      {city.targetKeywords.slice(0, 2).join(', ')}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <a
                        href={city.route}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(city.route);
                        }}
                        className="inline-flex items-center gap-1 text-[#2F6B26] hover:text-[#193815] font-bold text-xs"
                      >
                        Voir la page
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 bg-[#111D10] text-white rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl mb-1.5">
                Votre commune est située à proximité dans l’Essonne ?
              </h3>
              <p className="text-sm text-neutral-300">
                Demandez confirmation via le formulaire de devis ou sur la fiche Google Maps officielle.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#2F6B26] hover:bg-[#3F8A32] text-white font-bold text-sm rounded"
              >
                <MapPin className="w-4 h-4" />
                {SITE_INFO.phoneLabel}
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contact-devis')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded"
              >
                Demander un devis
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
