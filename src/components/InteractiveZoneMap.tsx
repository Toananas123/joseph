import { useState } from 'react';
import { MapPin, ArrowRight, Clock } from 'lucide-react';
import { CITIES, CitySeoPage } from '../data/citiesData';

interface InteractiveZoneMapProps {
  onNavigate: (route: string) => void;
  activeCitySlug?: string;
}

const ALWAYS_LABELED = new Set([
  'marcoussis',
  'nozay',
  'villejust',
  'la-ville-du-bois',
  'montlhery',
  'linas',
  'bruyeres-le-chatel',
  'fontenay-les-briis',
  'arpajon',
  'longjumeau',
  'sainte-genevieve-des-bois',
  'briis-sous-forges',
]);

export function InteractiveZoneMap({
  onNavigate,
  activeCitySlug = 'marcoussis',
}: InteractiveZoneMapProps) {
  const [selectedSlug, setSelectedSlug] = useState(activeCitySlug);
  const selectedCity: CitySeoPage = CITIES.find((c) => c.slug === selectedSlug) || CITIES[0];
  const baseCity = CITIES.find((c) => c.slug === 'marcoussis') || CITIES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive SVG Map */}
      <div className="lg:col-span-7 bg-[#111D10] rounded-lg border border-[#243B22] p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div>
            <p className="font-display font-bold text-white text-base">
              Secteur Marcoussis &amp; Essonne (91)
            </p>
            <p className="text-xs text-neutral-400">
              Cliquez sur une commune pour afficher le détail et sa page locale
            </p>
          </div>
          <span className="text-xs text-[#A3E635] font-semibold whitespace-nowrap shrink-0 tabular-nums">
            {CITIES.length} communes
          </span>
        </div>

        <div className="relative w-full aspect-[540/390] bg-[#162615] rounded-md border border-[#2A4227] overflow-hidden">
          <svg
            viewBox="0 0 540 390"
            className="w-full h-full"
            role="img"
            aria-label="Carte interactive des 18 communes autour de Marcoussis (91)"
          >
            <defs>
              <pattern id="grid91" width="36" height="36" patternUnits="userSpaceOnUse">
                <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(163,230,53,0.06)" strokeWidth="1" />
              </pattern>
              <radialGradient
                id="marcoussisRadius"
                cx={baseCity.mapPos.x}
                cy={baseCity.mapPos.y}
                r="225"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#84CC16" stopOpacity="0.28" />
                <stop offset="55%" stopColor="#4F7A0D" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#2F6B26" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="540" height="390" fill="url(#grid91)" />

            {/* Stylized Orge river curve */}
            <path
              d="M 215 365 Q 290 330 355 295 Q 430 250 510 215"
              fill="none"
              stroke="#7DD3FC"
              strokeOpacity="0.22"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <text x="488" y="205" fill="#7DD3FC" fontSize="9" fontWeight="600" opacity="0.6" textAnchor="end">
              L’Orge
            </text>

            {/* Stylized Yvette river curve */}
            <path
              d="M 65 80 Q 175 72 285 62 Q 395 55 505 70"
              fill="none"
              stroke="#7DD3FC"
              strokeOpacity="0.22"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <text x="90" y="64" fill="#7DD3FC" fontSize="9" fontWeight="600" opacity="0.6">
              L’Yvette
            </text>

            {/* Coverage glow centered on Marcoussis */}
            <circle cx={baseCity.mapPos.x} cy={baseCity.mapPos.y} r="225" fill="url(#marcoussisRadius)" />
            <circle
              cx={baseCity.mapPos.x}
              cy={baseCity.mapPos.y}
              r="92"
              fill="none"
              stroke="#84CC16"
              strokeOpacity="0.32"
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />
            <circle
              cx={baseCity.mapPos.x}
              cy={baseCity.mapPos.y}
              r="168"
              fill="none"
              stroke="#84CC16"
              strokeOpacity="0.18"
              strokeDasharray="4 6"
              strokeWidth="1"
            />

            {/* Connection lines from Marcoussis */}
            {CITIES.filter((c) => c.slug !== 'marcoussis').map((city) => (
              <line
                key={`line-${city.slug}`}
                x1={baseCity.mapPos.x}
                y1={baseCity.mapPos.y}
                x2={city.mapPos.x}
                y2={city.mapPos.y}
                stroke={selectedSlug === city.slug ? '#A3E635' : '#64748B'}
                strokeOpacity={selectedSlug === city.slug ? 0.9 : 0.22}
                strokeWidth={selectedSlug === city.slug ? 2 : 1}
              />
            ))}

            {/* All 18 city markers (selected rendered last to stay on top) */}
            {[...CITIES]
              .sort((a, b) => (a.slug === selectedSlug ? 1 : b.slug === selectedSlug ? -1 : 0))
              .map((city) => {
                const isSelected = selectedSlug === city.slug;
                const isBase = city.slug === 'marcoussis';
                const showLabel = isSelected || ALWAYS_LABELED.has(city.slug);
                const labelOffsetY =
                  city.slug === 'marcoussis' || city.slug === 'linas' || city.slug === 'ollainville'
                    ? 20
                    : -14;
                const shortLabel = city.name
                  .replace('Sainte-Geneviève-des-Bois', 'Ste-Geneviève')
                  .replace('Saint-Germain-lès-Arpajon', 'St-Germain')
                  .replace('Bruyères-le-Châtel', 'Bruyères')
                  .replace('Fontenay-lès-Briis', 'Fontenay')
                  .replace('Villebon-sur-Yvette', 'Villebon')
                  .replace('Saulx-les-Chartreux', 'Saulx')
                  .replace('Briis-sous-Forges', 'Briis');
                const boxWidth = Math.max(54, shortLabel.length * 5.6 + 12);

                return (
                  <g
                    key={city.slug}
                    transform={`translate(${city.mapPos.x}, ${city.mapPos.y})`}
                    onClick={() => setSelectedSlug(city.slug)}
                    className="cursor-pointer focus:outline-none"
                    role="button"
                    tabIndex={0}
                    aria-label={`Sélectionner ${city.name} (${city.postalCode})`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSlug(city.slug);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle r={isBase ? 17 : 13} fill="#84CC16" fillOpacity="0.28" />
                    )}
                    <circle
                      r={isBase ? 8 : isSelected ? 7 : 5}
                      fill={isSelected ? '#84CC16' : isBase ? '#A3E635' : '#F8FAFC'}
                      stroke={isSelected ? '#FFFFFF' : '#111D10'}
                      strokeWidth={isSelected ? 2 : 1.5}
                    />
                    {showLabel && (
                      <>
                        <rect
                          x={-boxWidth / 2}
                          y={labelOffsetY - 10}
                          width={boxWidth}
                          height={16}
                          rx="3"
                          fill={isSelected ? '#2F6B26' : '#0E190D'}
                          fillOpacity={isSelected ? 1 : 0.88}
                          stroke={isSelected ? '#A3E635' : '#324B30'}
                          strokeWidth="0.75"
                        />
                        <text
                          y={labelOffsetY + 1}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize={isSelected ? '8.8' : '7.8'}
                          fontWeight={isSelected || isBase ? '700' : '600'}
                        >
                          {isSelected ? city.name : shortLabel}
                        </text>
                      </>
                    )}
                  </g>
                );
              })}
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
          <span>Base : Marcoussis (91460)</span>
          <span>18 communes couvertes autour de Marcoussis</span>
        </div>
      </div>

      {/* Selected City Panel */}
      <div className="lg:col-span-5 bg-white border border-neutral-200 rounded-lg p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2F6B26] mb-2">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>
              {selectedCity.department} · {selectedCity.postalCode}
            </span>
          </div>

          <h3 className="font-display font-extrabold text-2xl text-neutral-900 mb-2">
            Paysagiste à {selectedCity.name}
          </h3>

          <p className="text-xs font-medium text-neutral-500 flex items-center gap-2 mb-4 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-neutral-400" />
            <span>{selectedCity.distanceFromBase}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedCity.driveTime}</span>
          </p>

          <p className="text-sm text-neutral-600 leading-relaxed mb-5">
            {selectedCity.heroIntro}
          </p>

          <div className="border-t border-neutral-200 pt-4 mb-5">
            <p className="text-xs font-semibold text-neutral-900 mb-2">
              Quartiers fréquemment desservis :
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {selectedCity.neighborhoods.join(' · ')}
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate(selectedCity.route)}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#2F6B26] hover:bg-[#24541D] text-white font-bold text-sm rounded transition-colors"
          >
            <span>Voir la page {selectedCity.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-2 border-t border-neutral-100">
            {CITIES.map((city) => (
              <button
                key={city.slug}
                type="button"
                onClick={() => setSelectedSlug(city.slug)}
                className={`text-xs font-semibold transition-colors ${
                  selectedSlug === city.slug
                    ? 'text-[#2F6B26] underline underline-offset-4'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
