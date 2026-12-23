import {
  Home as HomeIcon,
  ChevronRight,
  MapPin,
  ArrowRight,
  Clock,
  Check,
  Star,
} from 'lucide-react';
import { CitySeoPage, CITIES, getCityBySlug } from '../data/citiesData';
import { SITE_INFO } from '../data/siteData';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';

interface CitySeoPageViewProps {
  city: CitySeoPage;
  onNavigate: (route: string) => void;
}

export function CitySeoPageView({ city, onNavigate }: CitySeoPageViewProps) {
  const nearbyCities = city.nearbySlugs
    .map((slug) => getCityBySlug(slug))
    .filter((c): c is CitySeoPage => Boolean(c));

  const otherCities = CITIES.filter(
    (c) => c.slug !== city.slug && !city.nearbySlugs.includes(c.slug)
  );

  const scrollToForm = () => {
    const el = document.getElementById('devis-ville');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#111D10] text-white border-b-4 border-[#2F6B26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-400 mb-4">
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
              <a
                href="/zone-intervention"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/zone-intervention');
                }}
                className="hover:text-white"
              >
                Zone d’intervention
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
              <span className="text-[#A3E635] font-semibold">Paysagiste {city.name}</span>
            </nav>

            <p className="text-xs sm:text-sm font-semibold text-[#A3E635] mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {city.name} ({city.postalCode}) · {city.department}
              </span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span className="text-neutral-200 inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#A3E635] text-[#A3E635]" />
                {SITE_INFO.googleRating}/5 ({SITE_INFO.googleReviewCount} avis)
              </span>
            </p>

            <h1 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-tight mb-5">
              {city.h1}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-7">
              {city.heroIntro}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#2F6B26] hover:bg-[#3F8A32] text-white font-bold text-sm sm:text-base rounded transition-colors whitespace-nowrap"
              >
                <span>Devis gratuit à {city.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm sm:text-base rounded transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-[#2F6B26]" />
                <span>{SITE_INFO.phoneLabel}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-300 pt-4 border-t border-white/10 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#84CC16]" />
                {city.distanceFromBase} ({city.driveTime})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#84CC16]" />
                Déchets verts évacués
              </span>
              <span>{SITE_INFO.hoursShort}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-white/10 relative">
              <SafeImage
                src={city.localProject.image}
                alt={city.localProject.imageAlt}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111D10]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-bold text-[#A3E635]">Exemple de prestation</p>
                <p className="font-display font-bold text-base leading-snug">
                  {city.localProject.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Context & Neighborhoods */}
      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-sm font-bold text-[#2F6B26] mb-2">Proximité locale · {city.postalCode}</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-4">
              {city.localContextTitle}
            </h2>
            <p className="text-base text-neutral-700 leading-relaxed mb-6">
              {city.localContextBody}
            </p>

            <div className="bg-[#F4F8F1] border border-neutral-200 rounded-lg p-5 mb-6">
              <h3 className="font-display font-bold text-base text-neutral-900 mb-2">
                Types de jardins entretenus à {city.name}
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed">{city.housingTypes}</p>
            </div>

            <div>
              <h3 className="font-display font-bold text-base text-neutral-900 mb-2.5">
                Quartiers &amp; secteurs desservis à {city.name}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {city.neighborhoods.join(' · ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <article className="border border-neutral-200 rounded-lg overflow-hidden bg-neutral-50">
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={city.localProject.image}
                  alt={city.localProject.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold text-[#2F6B26] mb-1">
                  Réalisation · {city.name} ({city.postalCode})
                </p>
                <h3 className="font-display font-bold text-lg text-neutral-900 mb-2">
                  {city.localProject.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                  {city.localProject.description}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/realisations')}
                  className="text-xs font-bold text-[#2F6B26] hover:text-[#193815] inline-flex items-center gap-1"
                >
                  Voir toutes nos réalisations
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Priority Services */}
      <section className="py-14 bg-neutral-100 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-bold text-[#2F6B26] mb-1.5">Travaux couverts</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900">
              Nos prestations paysagères à {city.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {city.priorityServices.map((srv, idx) => (
              <div
                key={srv.title}
                className="bg-white border border-neutral-200 rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-[#2F6B26] mb-1.5 tabular-nums">0{idx + 1}</p>
                  <h3 className="font-display font-bold text-xl text-neutral-900 mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-4">{srv.detail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(srv.targetRoute)}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-bold text-[#2F6B26] hover:text-[#193815]"
                >
                  <span>En savoir plus</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local FAQ */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#2F6B26] mb-1.5">Questions fréquentes · {city.name}</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-7">
            Faire appel à un paysagiste à {city.name} ({city.postalCode})
          </h2>
          <FaqAccordion items={city.faqs} />
        </div>
      </section>

      {/* Prefilled Local Quote Form */}
      <section id="devis-ville" className="py-16 bg-[#2F6B26] text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-sm font-bold text-[#D9F99D] mb-2">
              {city.name} ({city.postalCode})
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight mb-4">
              Demandez votre devis gratuit à {city.name}
            </h2>
            <p className="text-base text-[#E6F4DC] leading-relaxed mb-6">
              Visite sur place depuis Marcoussis ({city.distanceFromBase}, {city.driveTime}) pour évaluer vos besoins d’entretien de jardin, taille de haies, plantations ou engazonnement.
            </p>
            <a
              href={SITE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#2F6B26]" />
              {SITE_INFO.phoneLabel}
            </a>
            <p className="text-sm text-[#E6F4DC] mt-3 tabular-nums">{SITE_INFO.hoursDetail}</p>
          </div>
          <div className="lg:col-span-7 text-neutral-900">
            <QuoteForm
              defaultCity={city.name}
              title={`Votre devis à ${city.name}`}
              subtitle={`Commune pré-sélectionnée : ${city.name} (${city.postalCode})`}
            />
          </div>
        </div>
      </section>

      {/* Internal SEO Linking to Nearby Cities */}
      <section className="py-12 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-xl text-neutral-900 mb-5">
            {SITE_INFO.brandName} intervient aussi autour de {city.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            {nearbyCities.map((nc) => (
              <a
                key={nc.slug}
                href={nc.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(nc.route);
                }}
                className="bg-white border border-neutral-200 hover:border-[#2F6B26] rounded-md p-4 transition-colors flex items-center justify-between gap-2"
              >
                <div>
                  <p className="font-display font-bold text-sm text-neutral-900">
                    Paysagiste {nc.name}
                  </p>
                  <p className="text-xs text-neutral-500 tabular-nums">{nc.postalCode} · {nc.driveTime}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#2F6B26] shrink-0" />
              </a>
            ))}
          </div>

          {otherCities.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-600 pt-3 border-t border-neutral-200">
              <span className="font-semibold text-neutral-800">Autres communes (91) :</span>
              {otherCities.map((oc) => (
                <a
                  key={oc.slug}
                  href={oc.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(oc.route);
                  }}
                  className="hover:text-[#2F6B26] hover:underline font-medium"
                >
                  {oc.name} ({oc.postalCode})
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
