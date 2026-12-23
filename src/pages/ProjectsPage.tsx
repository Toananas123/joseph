import { useState } from 'react';
import { Home as HomeIcon, ChevronRight, ArrowRight, MapPin, ZoomIn } from 'lucide-react';
import { PROJECTS, GALLERY_PHOTOS, SITE_INFO, ProjectItem, GalleryPhoto } from '../data/siteData';
import { SafeImage } from '../components/SafeImage';
import { LightboxModal } from '../components/LightboxModal';

interface ProjectsPageProps {
  onNavigate: (route: string) => void;
}

const FILTERS: { id: 'all' | ProjectItem['category']; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'taille', label: 'Taille de haies & buis' },
  { id: 'entretien', label: 'Entretien & propreté' },
  { id: 'plantations', label: 'Massifs & plantations' },
  { id: 'engazonnement', label: 'Engazonnement' },
];

const GALLERY_FILTERS: { id: 'all' | GalleryPhoto['category']; label: string }[] = [
  { id: 'all', label: 'Toutes les photos' },
  { id: 'taille', label: 'Taille & buis' },
  { id: 'entretien', label: 'Entretien & déchets verts' },
  { id: 'plantations', label: 'Création & massifs' },
  { id: 'engazonnement', label: 'Gazon' },
];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState<'all' | ProjectItem['category']>('all');
  const [galleryFilter, setGalleryFilter] = useState<'all' | GalleryPhoto['category']>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const filteredGallery =
    galleryFilter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((g) => g.category === galleryFilter);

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
            <span className="text-[#A3E635] font-semibold">Réalisations</span>
          </nav>

          <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Nos réalisations de jardin en Essonne (91)
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            La photo principale est reprise de la page ViziPlace de Joseph paysagiste JD. Les visuels complémentaires illustrent chaque prestation réalisée à Marcoussis et aux alentours.
          </p>
        </div>
      </section>

      {/* Projets filtrables */}
      <section className="py-12 sm:py-16 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#2F6B26] text-white border-[#2F6B26] shadow-sm'
                      : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#2F6B26] hover:text-neutral-900'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="bg-white border border-neutral-200 rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold text-neutral-500 mb-2">
                      <span className="text-[#2F6B26] font-bold">{project.categoryLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <a
                        href={`/paysagiste-${project.citySlug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/paysagiste-${project.citySlug}`);
                        }}
                        className="hover:text-[#2F6B26] hover:underline"
                      >
                        {project.city}
                      </a>
                    </p>
                    <h2 className="font-display font-bold text-lg text-neutral-900 mb-2">
                      {project.title}
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                      {project.summary}
                    </p>
                    <p className="text-xs font-semibold text-neutral-800 bg-[#F4F8F1] border border-neutral-200 rounded px-3 py-2">
                      {project.beforeAfterNote}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3.5 bg-neutral-50 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-neutral-600">{project.details[0]}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact-devis')}
                    className="font-bold text-[#2F6B26] hover:text-[#193815] inline-flex items-center gap-1"
                  >
                    Devis similaire
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Galerie complète */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900">
                Galerie photo complète
              </h2>
              <p className="text-sm text-neutral-600 mt-1">
                Cliquez sur une photo pour l’agrandir.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {GALLERY_FILTERS.map((f) => {
                const active = galleryFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setGalleryFilter(f.id);
                      setLightboxIndex(null);
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#111D10] text-white border-[#111D10]'
                        : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#111D10]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredGallery.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-md bg-neutral-100 border border-neutral-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6B26]"
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </span>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-[11px] font-medium text-[#A3E635] leading-tight">
                    {photo.categoryLabel}
                  </p>
                  <p className="text-sm font-bold text-white leading-snug">
                    {photo.label}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#2F6B26] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl mb-1.5">
              Un projet similaire à Marcoussis ou aux environs ?
            </h2>
            <p className="text-[#E6F4DC] text-sm sm:text-base">
              Visite sur place et devis détaillé gratuit avant tout engagement.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={SITE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#111D10] hover:bg-black text-white font-bold text-sm rounded"
            >
              <MapPin className="w-4 h-4 text-[#84CC16]" />
              {SITE_INFO.phoneLabel}
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/contact-devis')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded"
            >
              Devis gratuit
              <ArrowRight className="w-4 h-4 text-[#2F6B26]" />
            </button>
          </div>
        </div>
      </section>

      <LightboxModal
        photos={filteredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
