import { useState } from 'react';
import { MapPin, ArrowRight, Leaf, ZoomIn, Star, ExternalLink, CalendarDays } from 'lucide-react';
import {
  SITE_INFO,
  IMAGES,
  ENTRETIEN_SERVICES,
  CREATION_SERVICES,
  PROJECTS,
  GALLERY_PHOTOS,
  VERIFIED_COMMITMENTS,
  PROCESS_STEPS,
  SEASONAL_CALENDAR,
  GOOGLE_REVIEWS,
  HOME_FAQS,
} from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { SafeImage } from '../components/SafeImage';
import { InteractiveZoneMap } from '../components/InteractiveZoneMap';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';
import { LightboxModal } from '../components/LightboxModal';

interface HomePageProps {
  onNavigate: (route: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollToDevis = () => {
    const el = document.getElementById('devis-rapide');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. HERO FULL-BLEED (photo reprise de la page ViziPlace de Joseph paysagiste JD) */}
      <section className="relative bg-[#111D10] text-white overflow-hidden min-h-[620px] lg:min-h-[700px] flex items-center">
        <SafeImage
          src={IMAGES.heroGarden}
          alt="Jardin entretenu avec buis taillés et pelouse par Joseph paysagiste JD à Marcoussis"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C170B]/88 via-[#0C170B]/62 to-[#0C170B]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0C170B]/65 via-transparent to-[#0C170B]/45"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-36 sm:pb-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#A3E635] tracking-wide mb-4 tabular-nums">
              Marcoussis (91460) · Essonne (91) · {SITE_INFO.googleRating}/5 ({SITE_INFO.googleReviewCount} avis Google)
            </p>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-white mb-6">
              Votre paysagiste à Marcoussis, Joseph paysagiste JD.
            </h1>

            <p className="text-base sm:text-lg text-neutral-100 leading-relaxed max-w-xl mb-9 font-normal">
              Jardins créés et entretenus avec précision : tonte et entretien de jardin, taille de haies et arbustes, création de massifs, engazonnement et évacuation des déchets verts.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToDevis}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#2F6B26] hover:bg-[#3F8A32] active:bg-[#24541D] text-white font-medium text-base rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
              >
                <span>Demander un devis gratuit</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-base rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-5 h-5 text-[#2F6B26]" />
                <span>{SITE_INFO.phoneLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOS DEUX PÔLES DE PRESTATIONS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight leading-tight">
              Des soins précis pour chaque jardin
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              Qu’il s’agisse d’un entretien courant, d’une remise en ordre ou d’un nouvel aménagement, chaque prestation tient compte de votre terrain, du moment de l’année et du budget prévu.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Pôle Entretien */}
            <article className="flex flex-col border-b border-neutral-200 pb-8 lg:border-b-0 lg:pb-0">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6 rounded-sm">
                <SafeImage
                  src={IMAGES.entretien}
                  alt="Entretien de pelouse et allée de jardin en Essonne"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">
                Entretien de jardin &amp; taille
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                Passage ponctuel ou suivi régulier (hebdomadaire, mensuel ou saisonnier) avec tonte, reprise des contours, taille de haies et évacuation des déchets verts.
              </p>
              <ul className="divide-y divide-neutral-100 text-sm text-neutral-800 border-t border-neutral-200 pt-2 mb-7">
                {ENTRETIEN_SERVICES.map((s) => (
                  <li key={s.id} className="py-2.5 flex items-baseline justify-between gap-4">
                    <span className="font-semibold">{s.title}</span>
                    <span className="text-xs text-neutral-500 whitespace-nowrap">{s.priceLabel}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/entretien-jardin')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-[#2F6B26] hover:bg-[#24541D] text-white font-medium text-sm rounded-sm transition-colors"
              >
                <span>Découvrir l’entretien de jardin</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>

            {/* Pôle Création & Aménagement */}
            <article className="flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6 rounded-sm">
                <SafeImage
                  src={IMAGES.plantations}
                  alt="Création de massifs fleuris et plantations durables en Essonne"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">
                Création, plantations &amp; engazonnement
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                Création ou réorganisation de massifs de vivaces et d’arbustes, préparation du sol, semis ou pose de gazon en rouleau et visite conseil gratuite sur place.
              </p>
              <ul className="divide-y divide-neutral-100 text-sm text-neutral-800 border-t border-neutral-200 pt-2 mb-7">
                {CREATION_SERVICES.map((s) => (
                  <li key={s.id} className="py-2.5 flex items-baseline justify-between gap-4">
                    <span className="font-semibold">{s.title}</span>
                    <span className="text-xs text-[#2F6B26] font-medium whitespace-nowrap">{s.priceLabel}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/creation-amenagement')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-[#111D10] hover:bg-[#2F6B26] text-white font-medium text-sm rounded-sm transition-colors"
              >
                <span>Voir la création &amp; l’aménagement</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 3. BANDEAU D'APPEL VERT */}
      <section className="bg-[#2F6B26] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl mb-1.5">
              Devis gratuit et conseil directement dans votre jardin
            </h2>
            <p className="text-[#E6F4DC] text-sm sm:text-base tabular-nums">
              {SITE_INFO.hoursDetail} · {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
            </p>
          </div>
          <a
            href={SITE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-base rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            <MapPin className="w-5 h-5 text-[#2F6B26]" />
            <span>{SITE_INFO.phoneLabel}</span>
          </a>
        </div>
      </section>

      {/* 4. NOS RÉALISATIONS */}
      <section id="nos-realisations" className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#2F6B26] mb-2">
                Réalisations · Essonne (91)
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
                Exemples de travaux &amp; galerie jardin
              </h2>
              <p className="text-base text-neutral-600 mt-2">
                La photo de présentation provient directement de la page actuelle de Joseph paysagiste JD (ViziPlace), complétée par des visuels d’entretien, taille, massifs et engazonnement.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/realisations')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#2F6B26] hover:text-[#193815] whitespace-nowrap shrink-0"
            >
              <span>Voir toutes les réalisations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4 réalisations phares */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {PROJECTS.map((project) => (
              <article key={project.id} className="group bg-white border border-neutral-200 rounded-md overflow-hidden flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-neutral-500 mb-1.5">
                    <span className="text-[#2F6B26] font-semibold">{project.categoryLabel}</span>
                    <span aria-hidden="true"> · </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/paysagiste-${project.citySlug}`)}
                      className="hover:text-[#2F6B26] hover:underline transition-colors"
                    >
                      {project.city}
                    </button>
                  </p>
                  <h3 className="font-display font-bold text-lg text-neutral-900 leading-snug mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed flex-1">
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Galerie photo interactive */}
          <div className="border-t border-neutral-200 pt-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <h3 className="font-display font-bold text-2xl text-neutral-900">
                  Galerie photo
                </h3>
                <p className="text-sm text-neutral-600 mt-1">
                  Cliquez sur une photo pour l’agrandir.
                </p>
              </div>
              <span className="text-xs font-semibold text-neutral-500 tabular-nums whitespace-nowrap">
                {GALLERY_PHOTOS.length} photos
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {GALLERY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className={`group relative overflow-hidden rounded-md bg-neutral-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6B26] ${
                    index === 0 ? 'col-span-2 aspect-[16/9] sm:aspect-auto' : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <p className="text-[11px] font-medium text-[#A3E635] leading-tight">
                      {photo.categoryLabel}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                      {photo.label}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. DÉROULEMENT & ENGAGEMENTS */}
      <section className="py-16 sm:py-24 bg-[#111D10] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-8">
              Quatre étapes, zéro surprise
            </h2>
            <ol className="divide-y divide-white/10 border-t border-b border-white/10">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="py-5 flex gap-5">
                  <span className="font-display font-bold text-xl text-[#84CC16] tabular-nums shrink-0 w-8">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-medium text-base text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
                Votre jardin, entre des mains attentives
              </h2>
              <p className="text-xs text-[#A3E635] font-medium tabular-nums">
                {SITE_INFO.city} ({SITE_INFO.postalCode})
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {VERIFIED_COMMITMENTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-white/5 border border-white/10 p-6 flex flex-col justify-between rounded-sm"
                >
                  <div>
                    <Leaf className="w-5 h-5 text-[#84CC16] mb-3" />
                    <h3 className="font-display font-bold text-base text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALENDRIER SAISONNIER */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#2F6B26] mb-2 inline-flex items-center gap-1.5">
              <CalendarDays className="w-4 h-4" />
              Calendrier
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
              Les travaux du jardin selon la saison
            </h2>
            <p className="text-base text-neutral-600 mt-2">
              Les besoins du jardin évoluent au cours de l’année. Découvrez les interventions adaptées à chaque période.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-neutral-200">
            {SEASONAL_CALENDAR.map((item) => (
              <div key={item.season} className="p-6 border-r border-b border-neutral-200 flex flex-col">
                <p className="text-xs font-medium text-neutral-500 mb-1 tabular-nums">{item.period}</p>
                <h3 className="font-display font-bold text-xl text-neutral-900 mb-3">{item.season}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-4 flex-1">
                  {item.summary}
                </p>
                <ul className="space-y-1 text-xs font-medium text-[#2F6B26] border-t border-neutral-100 pt-3">
                  {item.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. AVIS CLIENTS GOOGLE */}
      <section className="py-16 sm:py-20 bg-[#F4F8F1] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#2F6B26] mb-1.5 inline-flex items-center gap-1.5 tabular-nums">
                <Star className="w-4 h-4 fill-[#2F6B26]" />
                {SITE_INFO.googleRating}/5 · {SITE_INFO.googleReviewCount} avis sur Google
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
                Ce que nos clients disent de nous
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F6B26] hover:text-[#193815]"
              >
                <span>Lire tous les avis Google</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-neutral-300 hover:border-[#2F6B26] text-xs font-semibold text-neutral-900 rounded-sm transition-colors"
              >
                Laisser un avis
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {GOOGLE_REVIEWS.map((review) => (
              <a
                key={review.id}
                href={review.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-neutral-200 hover:border-[#2F6B26] rounded-md p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-[#2F6B26] mb-3" aria-label={`${review.rating} sur 5`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#2F6B26]" />
                    ))}
                  </div>
                  <p className="text-sm text-neutral-700 leading-relaxed mb-4">
                    « {review.text} »
                  </p>
                </div>
                <div className="flex items-center gap-2.5 pt-3 border-t border-neutral-100">
                  <span className="w-8 h-8 rounded-full bg-[#F1F7EC] text-[#2F6B26] font-bold text-xs flex items-center justify-center shrink-0">
                    {review.initial}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-neutral-900 truncate">{review.author}</p>
                    <p className="text-[11px] text-neutral-500">{review.dateLabel}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. ZONE D'INTERVENTION & 18 PAGES LOCALES */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
              Zone d’intervention autour de Marcoussis (91)
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              Joseph paysagiste JD intervient à Marcoussis (91460) et dans les {CITIES.length - 1} communes voisines de l’Essonne. Sélectionnez votre ville pour accéder à la page dédiée.
            </p>
          </div>

          <InteractiveZoneMap onNavigate={onNavigate} />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-t border-l border-neutral-200">
            {CITIES.map((city) => (
              <a
                key={city.slug}
                href={city.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(city.route);
                }}
                className="group p-4 border-r border-b border-neutral-200 hover:bg-[#F4F8F1] transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-neutral-500 tabular-nums mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#2F6B26] shrink-0" />
                    {city.postalCode} · {city.driveTime}
                  </p>
                  <h3 className="font-display font-bold text-sm text-neutral-900 group-hover:text-[#2F6B26] transition-colors leading-snug">
                    Paysagiste {city.name}
                  </h3>
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#2F6B26]">
                  Voir la page
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="py-16 sm:py-20 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight mb-8">
            Questions fréquentes
          </h2>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* 10. CONTACT & DEVIS */}
      <section id="devis-rapide" className="py-16 sm:py-24 bg-[#2F6B26] text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight mb-5">
              Un projet d’entretien ou de création de jardin ?
            </h2>
            <p className="text-base text-[#E6F4DC] leading-relaxed mb-8">
              Décrivez votre besoin pour convenir d’une visite sur place à Marcoussis ou dans votre commune de l’Essonne (91). Devis détaillé et gratuit avant le début des travaux.
            </p>

            <div className="space-y-3 border-t border-white/25 pt-6">
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded-sm transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#2F6B26]" />
                <span>{SITE_INFO.phoneLabel}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
              <p className="text-sm text-[#E6F4DC] tabular-nums pt-2">
                {SITE_INFO.hoursDetail}
              </p>
              <p className="text-sm text-[#E6F4DC]">
                {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 text-neutral-900">
            <QuoteForm
              title="Recevoir mon devis gratuit"
              subtitle="Réponse rapide · Sans engagement."
            />
          </div>
        </div>
      </section>

      <LightboxModal
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
