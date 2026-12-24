import { useEffect, useState } from 'react';
import { ExternalLink, GitBranch, Mic, PenLine, Puzzle, Search, Sprout, Users, type LucideIcon } from 'lucide-react';
import { GLOSSARY, GLOSSARY_TOPICS, termId, type Term } from '@/data/glossary';
import { LANGUAGES } from '@/data/languages';
import type { LanguageData } from '@/data/types';
import { defaultFilters, type FilterState } from '@/lib/filters';
import { sectionId } from '@/lib/sections';
import { GridLink } from './GridLink';
import { JumpNav, MeetLink, SectionHeading } from './Sections';

interface GlossaryViewProps {
  anchor: { id: string };
  onSelect: (lang: LanguageData) => void;
  onOpenGrid: (f: FilterState) => void;
}

const ICONS: Record<string, LucideIcon> = {
  sounds: Mic,
  grammar: Puzzle,
  writing: PenLine,
  speakers: Users,
  origins: GitBranch,
  revival: Sprout,
};

/** Lower case without accents, so "stod" finds "Stød". */
const plain = (text: string) =>
  text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ø/g, 'o');

function matches(term: Term, query: string) {
  const text = plain([term.term, term.definition, term.example?.text ?? '', ...(term.traits ?? [])].join(' '));
  return plain(query).split(/\s+/).every((word) => text.includes(word));
}

export function GlossaryView({ anchor, onSelect, onOpenGrid }: GlossaryViewProps) {
  const [query, setQuery] = useState('');
  const [lastAnchor, setLastAnchor] = useState(anchor);
  // A link to a term clears the search, which could hide that term.
  if (anchor !== lastAnchor) {
    setLastAnchor(anchor);
    if (anchor.id) setQuery('');
  }

  useEffect(() => {
    if (anchor.id) document.getElementById(anchor.id)?.scrollIntoView({ block: 'start' });
  }, [anchor]);

  const search = query.trim();
  const topics = GLOSSARY_TOPICS.map((topic) => ({
    ...topic,
    terms: search ? topic.terms.filter((t) => matches(t, search)) : topic.terms,
  })).filter((topic) => topic.terms.length > 0);
  const found = topics.reduce((sum, topic) => sum + topic.terms.length, 0);

  return (
    <div className="mx-auto max-w-3xl pb-10">
      <h2 className="font-serif text-2xl font-semibold text-slate-100">Glossary</h2>
      <p className="mt-2 text-sm text-slate-400">
        The linguistic terms used in this atlas, in plain words. Pick a characteristic to see the languages that have it.
      </p>

      <div className="relative mt-5">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          aria-label="Search the glossary"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${GLOSSARY.length} terms, e.g. tone or SOV`}
          className="w-full rounded-xl border border-ink-600 bg-ink-800 py-3 pl-12 pr-4 text-base text-slate-100 placeholder-slate-400 outline-hidden transition focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/20"
        />
      </div>
      <p role="status" className={search ? 'mt-3 text-sm text-slate-400' : 'sr-only'}>
        {search && (found === 0 ? `Nothing found for “${search}”.` : `${found} ${found === 1 ? 'term' : 'terms'} found`)}
      </p>

      {!search && <JumpNav label="Topics" sections={GLOSSARY_TOPICS} />}

      {topics.map((topic) => (
        <section key={topic.id} aria-labelledby={sectionId(topic.id)} className="mt-10">
          <SectionHeading id={topic.id} title={topic.title} icon={ICONS[topic.id]} />
          <dl className="mt-2 divide-y divide-ink-600 border-t border-ink-600">
            {topic.terms.map((t) => {
              const id = termId(t.term);
              const lang = LANGUAGES.find((l) => l.id === t.example?.languageId);
              return (
                <div
                  key={t.term}
                  id={id}
                  className={`grid gap-x-6 gap-y-2 py-5 sm:grid-cols-[12rem_1fr] ${anchor.id === id ? 'bg-orange-500/10 shadow-[inset_3px_0_0_var(--color-orange-500)] max-sm:pl-4 sm:px-4' : ''}`}
                >
                  <dt className="font-serif text-xl font-semibold leading-tight text-slate-100">{t.term}</dt>
                  <dd className="min-w-0">
                    <p className="text-base leading-relaxed text-slate-300">
                      {t.definition}{' '}
                      <a className="whitespace-nowrap text-xs text-slate-400 underline hover:text-slate-200" href={`https://en.wikipedia.org/wiki/${t.wiki}`} target="_blank" rel="noopener noreferrer">
                        Wikipedia
                        <ExternalLink className="ml-1 inline h-3 w-3" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </p>
                    {t.example && lang && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        <span className="font-semibold">In the atlas:</span> {t.example.text}{' '}
                        <MeetLink lang={lang} onSelect={onSelect} />
                      </p>
                    )}
                    {t.traits && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {t.traits.map((trait) => (
                          <GridLink
                            key={trait}
                            filters={{ ...defaultFilters(), trait }}
                            onOpen={onOpenGrid}
                            className="rounded-full border border-ink-600 px-2.5 py-1 text-xs text-slate-400 transition hover:border-orange-500/60 hover:text-slate-100"
                          >
                            {trait} ({LANGUAGES.filter((l) => l.characteristics.includes(trait)).length}) →
                          </GridLink>
                        ))}
                      </div>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
      ))}
    </div>
  );
}
