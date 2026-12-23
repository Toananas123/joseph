import { MapPin, Check, ArrowRight, Home as HomeIcon, ChevronRight } from 'lucide-react';
import { ENTRETIEN_SERVICES, CREATION_SERVICES, SITE_INFO, IMAGES } from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion, FaqEntry } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';

interface ServicesPageProps {
  mode: 'entretien' | 'creation';
  onNavigate: (route: string) => void;
}

const ENTRETIEN_FAQS: FaqEntry[] = [
  {
    question: 'Proposez-vous un entretien régulier ?',
    answer:
      'Oui, une intervention unique comme un suivi régulier peut être prévu. Ensemble, vous déterminez un passage hebdomadaire, mensuel ou saisonnier en fonction de votre jardin et de votre budget.',
  },
  {
    question: 'Quand prévoir la taille d’une haie ?',
    answer:
      'Deux interventions sont généralement suffisantes : l’une vers la fin de l’hiver, l’autre à la fin de l’été. Pour préserver les oiseaux présents dans les haies, les tailles importantes sont à éviter de la mi-mars à la fin juillet.',
  },
  {
    question: 'Que deviennent les déchets verts ?',
    answer:
      'Les résidus de tonte, de taille et les branches sont retirés à la fin du chantier. Vous pouvez toutefois demander à les garder pour alimenter votre compost ou réaliser un paillage.',
  },
];

const CREATION_FAQS: FaqEntry[] = [
  {
    question: 'Comment choisir entre semis et plaques de gazon ?',
    answer:
      'Après examen de votre terrain et de l’exposition, nous vous conseillons la méthode la plus adaptée : le semis pour une solution économique ou les plaques de gazon pour un résultat vert immédiat.',
  },
  {
    question: 'Comment sont choisis les végétaux pour un massif ?',
    answer:
      'Arbustes et plantes vivaces sont sélectionnés en accord avec la lumière, la nature du sol et l’entretien souhaité pour que le massif s’épanouisse durablement.',
  },
  {
    question: 'Le devis et la visite sur place sont-ils gratuits ?',
    answer:
      'Oui, aucun frais n’est demandé pour la visite de diagnostic et le devis détaillé à Marcoussis et dans les communes voisines.',
  },
];

export function ServicesPage({ mode, onNavigate }: ServicesPageProps) {
  const isEntretien = mode === 'entretien';
  const services = isEntretien ? ENTRETIEN_SERVICES : CREATION_SERVICES;
  const faqs = isEntretien ? ENTRETIEN_FAQS : CREATION_FAQS;
  const heroImage = isEntretien ? IMAGES.tailleHaies : IMAGES.plantations;
  const heroTitle = isEntretien
    ? 'Entretien de jardin, taille de haies et déchets verts (91)'
    : 'Création de massifs, plantations et engazonnement (91)';
  const heroSubtitle = isEntretien
    ? 'Tonte de pelouse, reprise des contours, désherbage, taille de haies et arbustes, et évacuation des déchets verts à Marcoussis et dans les communes voisines.'
    : 'Création et réorganisation de massifs de vivaces, préparation des sols, semis ou pose de gazon en rouleau, et visite conseil gratuite sur place.';

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-[#111D10] text-white border-b-4 border-[#2F6B26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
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
              <span className="text-[#A3E635] font-semibold">
                {isEntretien ? 'Entretien de jardin' : 'Création & aménagement'}
              </span>
            </nav>

            <h1 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-tight mb-5">
              {heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-7">
              {heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#devis-page"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#2F6B26] hover:bg-[#3F8A32] text-white font-bold text-sm rounded transition-colors"
              >
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#2F6B26]" />
                {SITE_INFO.phoneLabel}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-white/10">
              <SafeImage src={heroImage} alt={heroTitle} loading="eager" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Anchor Bar */}
      <div className="bg-neutral-100 border-b border-neutral-200 sticky top-16 sm:top-20 z-20 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center gap-6 overflow-x-auto py-3">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-xs font-bold text-neutral-700 hover:text-[#2F6B26] whitespace-nowrap shrink-0 transition-colors"
            >
              {s.index}. {s.shortTitle}
            </a>
          ))}
        </div>
      </div>

      {/* Detailed Service Chapters */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          {services.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-neutral-200 last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] rounded-lg overflow-hidden border border-neutral-200 bg-neutral-100">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="text-sm font-bold text-[#2F6B26] mb-2 tabular-nums">
                    Prestation {service.index} · {service.priceLabel}
                  </p>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">
                    {service.title}
                  </h2>
                  <p className="text-base text-neutral-700 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                        <Check className="w-4 h-4 text-[#2F6B26] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bg-neutral-50 border border-neutral-200 rounded-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs sm:text-sm text-neutral-600">
                      <p><strong className="text-neutral-900">Idéal pour :</strong> {service.idealFor}</p>
                      <p className="mt-1"><strong className="text-neutral-900">Organisation :</strong> {service.estimatedDelay}</p>
                    </div>
                    <a
                      href="#devis-page"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#2F6B26] hover:bg-[#24541D] text-white text-xs sm:text-sm font-bold rounded whitespace-nowrap shrink-0 transition-colors"
                    >
                      Devis gratuit
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Cross-link + Cities */}
      <section className="py-12 bg-[#F4F8F1] border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-2xl text-neutral-900 mb-2">
              {isEntretien
                ? 'Découvrez aussi nos prestations de création'
                : 'Découvrez nos prestations d’entretien courant'}
            </h2>
            <p className="text-sm text-neutral-600 mb-4">
              {SITE_INFO.brandName} intervient à Marcoussis et dans les communes voisines de l’Essonne (91).
            </p>
            <button
              type="button"
              onClick={() => onNavigate(isEntretien ? '/creation-amenagement' : '/entretien-jardin')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111D10] hover:bg-[#2F6B26] text-white text-sm font-bold rounded transition-colors"
            >
              <span>{isEntretien ? 'Création & engazonnement' : 'Entretien & taille de haies'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-bold text-neutral-700 mb-3">
              Communes couvertes autour de Marcoussis (91) :
            </p>
            <div className="flex flex-wrap gap-2">
              {CITIES.map((city) => (
                <a
                  key={city.slug}
                  href={city.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(city.route);
                  }}
                  className="px-3 py-1.5 bg-white border border-neutral-300 hover:border-[#2F6B26] hover:text-[#2F6B26] text-xs font-semibold text-neutral-800 rounded transition-colors"
                >
                  {city.name} ({city.postalCode})
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl text-neutral-900 mb-8">
            Questions fréquentes sur {isEntretien ? 'l’entretien de jardin' : 'la création & les plantations'}
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* Embedded Quote CTA */}
      <section id="devis-page" className="py-16 bg-[#2F6B26] text-white scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-3">
              Obtenez un devis gratuit {isEntretien ? 'entretien' : 'aménagement'}
            </h2>
            <p className="text-[#E6F4DC] text-base">
              Visite sur place à Marcoussis (91460) et dans tout le secteur voisin.
            </p>
          </div>
          <div className="text-neutral-900">
            <QuoteForm
              defaultService={services[0].title}
              title={`Devis ${isEntretien ? 'entretien de jardin' : 'création & plantations'}`}
              subtitle="Proposition détaillée et sans engagement."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
