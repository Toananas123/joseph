import { Home as HomeIcon, ChevronRight, MapPin, Clock, Star, Check, ExternalLink } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { QuoteForm } from '../components/QuoteForm';

interface ContactPageProps {
  onNavigate: (route: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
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
            <span className="text-[#A3E635] font-semibold">Contact &amp; Devis gratuit</span>
          </nav>

          <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Contactez {SITE_INFO.brandName}
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Paysagiste à Marcoussis (91460) et dans les communes voisines de l’Essonne pour l’entretien de jardin, la taille de haies, la création de massifs et l’engazonnement.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#2F6B26] text-white rounded-lg p-6 sm:p-8">
              <p className="text-xs font-bold text-[#D9F99D] mb-2">Fiche officielle Google Maps</p>
              <h2 className="font-display font-bold text-2xl mb-3">
                Besoin d’un devis gratuit ?
              </h2>
              <p className="text-sm text-[#E6F4DC] leading-relaxed mb-5">
                {SITE_INFO.phoneNote}
              </p>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded transition-colors mb-4"
              >
                <MapPin className="w-4 h-4 text-[#2F6B26]" />
                {SITE_INFO.phoneLabel}
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
              <p className="text-sm text-[#E6F4DC] tabular-nums">{SITE_INFO.hoursDetail}</p>
            </div>

            <div className="bg-white border border-neutral-200 rounded-lg p-6 space-y-4">
              <h3 className="font-display font-bold text-lg text-neutral-900">
                Informations pratiques
              </h3>

              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-[#2F6B26] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">{SITE_INFO.brandName}</p>
                  <p className="text-neutral-600">
                    {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
                  </p>
                  <a
                    href={SITE_INFO.googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#2F6B26] hover:underline inline-flex items-center gap-1 mt-1"
                  >
                    Ouvrir l’itinéraire Google Maps
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Clock className="w-5 h-5 text-[#2F6B26] shrink-0 mt-0.5" />
                <div className="w-full">
                  <p className="font-bold text-neutral-900 mb-1.5">Horaires d’ouverture</p>
                  <ul className="space-y-1 text-xs text-neutral-600 tabular-nums">
                    {SITE_INFO.hoursTable.map((row) => (
                      <li key={row.day} className="flex justify-between gap-4 border-b border-neutral-100 pb-1 last:border-b-0">
                        <span>{row.day}</span>
                        <span className={row.hours === 'Fermé' ? 'text-neutral-400' : 'font-semibold text-neutral-800'}>
                          {row.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Star className="w-5 h-5 text-[#2F6B26] fill-[#2F6B26] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900 tabular-nums">
                    Note Google : {SITE_INFO.googleRating}/5 ({SITE_INFO.googleReviewCount} avis)
                  </p>
                  <a
                    href={SITE_INFO.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#2F6B26] hover:underline"
                  >
                    Laisser un avis sur Google
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 space-y-2 text-sm text-neutral-700">
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#2F6B26] shrink-0" />
                  Devis gratuit et détaillé sur place
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#2F6B26] shrink-0" />
                  Intervention ponctuelle ou entretien régulier
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#2F6B26] shrink-0" />
                  Déchets verts rassemblés et évacués
                </p>
              </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-lg p-6">
              <h3 className="font-display font-bold text-base text-neutral-900 mb-3">
                Communes desservies ({CITIES.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {CITIES.map((city) => (
                  <a
                    key={city.slug}
                    href={city.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(city.route);
                    }}
                    className="px-2.5 py-1 text-xs font-semibold bg-neutral-100 hover:bg-[#F4F8F1] hover:text-[#2F6B26] text-neutral-700 rounded transition-colors"
                  >
                    {city.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Complete Quote Form */}
          <div className="lg:col-span-7 space-y-6">
            <QuoteForm
              title="Formulaire de demande de devis"
              subtitle="Décrivez votre besoin : entretien de jardin, taille de haies, création de massifs, engazonnement ou évacuation des déchets verts."
            />

            <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden">
              <iframe
                title="Localisation de Joseph paysagiste JD à Marcoussis"
                src="https://www.google.com/maps/embed?pb=!1m5!3m3!1m2!1s0x64f48e55904e850f%3A0x5178832b48c17c36!2sJoseph%20paysagiste%20JD!5e0!3m2!1sfr!2sfr"
                loading="lazy"
                className="w-full h-72 border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
