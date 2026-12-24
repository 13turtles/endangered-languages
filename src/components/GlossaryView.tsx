import { useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { GLOSSARY, termId } from '@/data/glossary';
import { LANGUAGES } from '@/data/languages';
import { defaultFilters, type FilterState } from '@/lib/filters';
import { GridLink } from './GridLink';

interface GlossaryViewProps {
  anchor: string;
  onOpenGrid: (f: FilterState) => void;
}

export function GlossaryView({ anchor, onOpenGrid }: GlossaryViewProps) {
  useEffect(() => {
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
  }, [anchor]);

  return (
    <div className="mx-auto max-w-3xl pb-10">
      <h2 className="font-serif text-2xl font-semibold text-slate-100">Glossary</h2>
      <p className="mt-2 text-sm text-slate-400">
        The linguistic terms used in this atlas, in plain words. Pick a characteristic to see the languages that have it.
      </p>
      <dl className="mt-5 space-y-3">
        {GLOSSARY.map((t) => (
          <div
            key={t.term}
            id={termId(t.term)}
            className={`rounded-2xl border bg-ink-800 p-4 ${anchor === termId(t.term) ? 'border-orange-500' : 'border-ink-700'}`}
          >
            <dt className="font-serif text-base font-semibold text-slate-100">{t.term}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-slate-300">
              {t.definition}{' '}
              <a className="whitespace-nowrap text-xs text-slate-400 underline hover:text-slate-200" href={`https://en.wikipedia.org/wiki/${t.wiki}`} target="_blank" rel="noopener noreferrer">
                Wikipedia
                <ExternalLink className="ml-1 inline h-3 w-3" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {t.traits && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {t.traits.map((trait) => (
                    <GridLink
                      key={trait}
                      filters={{ ...defaultFilters(), trait }}
                      onOpen={onOpenGrid}
                      className="rounded-lg border border-ink-600 px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-orange-500/60 hover:text-slate-100"
                    >
                      {trait} ({LANGUAGES.filter((l) => l.characteristics.includes(trait)).length}) →
                    </GridLink>
                  ))}
                </div>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
