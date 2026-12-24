import { ArrowRight } from 'lucide-react';
import { FACTS } from '@/data/facts';
import { LANGUAGES } from '@/data/languages';
import type { LanguageData } from '@/data/types';
import { defaultFilters, type FilterState } from '@/lib/filters';
import { languageHref } from '@/lib/routes';
import { AppLink } from './AppLink';
import { GridLink } from './GridLink';

interface FactsViewProps {
  onSelect: (lang: LanguageData) => void;
  onOpenGrid: (f: FilterState) => void;
}

export function FactsView({ onSelect, onOpenGrid }: FactsViewProps) {
  return (
    <div className="mx-auto max-w-3xl pb-10">
      <h2 className="font-serif text-2xl font-semibold text-slate-100">Did you know?</h2>
      <p className="mt-2 text-sm text-slate-400">Titbits from the atlas. Each entry lists its sources.</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {FACTS.map((fact) => {
          const lang = LANGUAGES.find((l) => l.id === fact.languageId);
          if (!lang) return null;
          return (
            <li key={fact.languageId} className="flex flex-col rounded-2xl border border-ink-700 bg-ink-800 p-4">
              <p className="text-sm leading-relaxed text-slate-200">{fact.text}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 text-xs">
                <AppLink href={languageHref(lang.id, window.location.pathname)} onOpen={() => onSelect(lang)} className="inline-flex items-center gap-1 font-semibold text-slate-100 underline hover:text-orange-500">
                  Meet {lang.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </AppLink>
                {fact.trait && (
                  <GridLink filters={{ ...defaultFilters(), trait: fact.trait }} onOpen={onOpenGrid} className="text-slate-400 underline hover:text-slate-200">
                    More: {fact.trait}
                  </GridLink>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
