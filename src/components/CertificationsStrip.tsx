import { Star, ClipboardCheck, Leaf } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export function CertificationsStrip() {
  return (
    <section
      aria-label="Garanties et avis clients"
      className="bg-white border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-9">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
          <div className="flex items-center justify-center md:justify-start gap-4 py-5 md:py-2 md:pr-8">
            <div className="w-12 h-12 rounded-md bg-[#F1F7EC] text-[#2F6B26] flex items-center justify-center shrink-0">
              <Star className="w-6 h-6 fill-[#2F6B26]" />
            </div>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug tabular-nums">
                {SITE_INFO.googleRating}/5 sur Google
              </p>
              <p className="text-sm text-neutral-600 mt-0.5 tabular-nums">
                {SITE_INFO.googleReviewCount} avis vérifiés
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 py-5 md:py-2 md:px-8">
            <div className="w-12 h-12 rounded-md bg-[#F1F7EC] text-[#2F6B26] flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">
                Devis gratuit
              </p>
              <p className="text-sm text-neutral-600 mt-0.5">
                Visite et conseil sur place
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-end gap-4 py-5 md:py-2 md:pl-8">
            <div className="w-12 h-12 rounded-md bg-[#F1F7EC] text-[#2F6B26] flex items-center justify-center shrink-0">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">
                Chantier propre
              </p>
              <p className="text-sm text-neutral-600 mt-0.5">
                Déchets verts évacués
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
