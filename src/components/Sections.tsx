import { ArrowRight, type LucideIcon } from 'lucide-react';
import type { LanguageData } from '@/data/types';
import { languageHref } from '@/lib/routes';
import { jumpTo, sectionId } from '@/lib/sections';
import { AppLink } from './AppLink';

/** Buttons that jump to the sections of a page. */
export function JumpNav({ label, sections }: { label: string; sections: { id: string; title: string }[] }) {
  return (
    <nav aria-label={label} className="mt-10 flex flex-wrap gap-2">
      {sections.map(({ id, title }) => (
        <button
          key={id}
          onClick={() => jumpTo(id)}
          className="rounded-full border border-ink-600 px-3 py-1.5 text-xs text-slate-300 transition hover:border-orange-500/60 hover:text-slate-100"
        >
          {title}
        </button>
      ))}
    </nav>
  );
}

export function SectionHeading({ id, title, icon: Icon }: { id: string; title: string; icon?: LucideIcon }) {
  return (
    <h3
      id={sectionId(id)}
      tabIndex={-1}
      className="flex scroll-mt-4 items-center gap-2 font-serif text-lg font-semibold text-slate-100 outline-none"
    >
      {Icon && <Icon className="h-5 w-5 shrink-0 text-orange-500" />}
      {title}
    </h3>
  );
}

export function MeetLink({ lang, onSelect }: { lang: LanguageData; onSelect: (lang: LanguageData) => void }) {
  return (
    <AppLink
      href={languageHref(lang, window.location.pathname)}
      onOpen={() => onSelect(lang)}
      className="inline-flex items-center gap-1 text-sm font-semibold text-slate-100 underline hover:text-orange-500"
    >
      Meet {lang.name}
      <ArrowRight className="h-3.5 w-3.5" />
    </AppLink>
  );
}
