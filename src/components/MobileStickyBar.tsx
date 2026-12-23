import { MapPin, FileText } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface MobileStickyBarProps {
  onNavigate: (route: string) => void;
}

export function MobileStickyBar({ onNavigate }: MobileStickyBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#132212]/95 backdrop-blur-sm border-t border-[#3F8A32]/80 px-3 py-2 flex items-center gap-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.28)]">
      <a
        href={SITE_INFO.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-3 bg-[#2F6B26] active:bg-[#24541D] text-white text-sm font-bold rounded whitespace-nowrap"
      >
        <MapPin className="w-4 h-4 shrink-0" />
        <span>Fiche Google</span>
      </a>
      <button
        type="button"
        onClick={() => onNavigate('/contact-devis')}
        className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-3 bg-white active:bg-neutral-100 text-neutral-950 text-sm font-bold rounded whitespace-nowrap"
      >
        <FileText className="w-4 h-4 text-[#2F6B26] shrink-0" />
        <span>Devis gratuit</span>
      </button>
    </div>
  );
}
