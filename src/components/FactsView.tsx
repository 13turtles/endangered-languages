import { useState } from 'react';
import { Compass, ScrollText, Shuffle, Sprout, Tag, Users, Volume2, type LucideIcon } from 'lucide-react';
import { FACT_THEMES, FACTS, type Fact } from '@/data/facts';
import { LANGUAGES } from '@/data/languages';
import { EGIDS_CONFIG, type LanguageData } from '@/data/types';
import { defaultFilters, type FilterState } from '@/lib/filters';
import { sectionId } from '@/lib/sections';
import { GridLink } from './GridLink';
import { JumpNav, MeetLink, SectionHeading } from './Sections';

interface FactsViewProps {
  onSelect: (lang: LanguageData) => void;
  onOpenGrid: (f: FilterState) => void;
}

const ICONS: Record<string, LucideIcon> = {
  sounds: Volume2,
  world: Compass,
  talking: Users,
  names: Tag,
  stories: ScrollText,
  voices: Sprout,
};

const languageOf = (fact: Fact) => LANGUAGES.find((l) => l.id === fact.languageId);

/** A random fact, never the one already shown. */
function randomFact(current?: Fact) {
  const others = FACTS.filter((f) => f !== current);
  return others[Math.floor(Math.random() * others.length)];
}

function Spotlight({ onSelect }: Pick<FactsViewProps, 'onSelect'>) {
  const [fact, setFact] = useState(() => randomFact());
  const lang = languageOf(fact);
  if (!lang) return null;
  const level = EGIDS_CONFIG[lang.egidsLevel];
  return (
    <section aria-label="A random fact" className="mt-5">
      <div aria-live="polite">
        <div key={fact.languageId} className="motion-safe:animate-riseIn">
          <div
            className="flex min-h-48 items-center rounded-3xl rounded-bl-xs border-2 bg-ink-800 p-6 sm:min-h-44 sm:p-8"
            style={{ borderColor: level.hex }}
          >
            <p className="font-serif text-xl leading-snug text-slate-100 sm:text-2xl">{fact.text}</p>
          </div>
          <p className="mt-3 text-sm text-slate-400">
            {lang.autonym && lang.autonym !== lang.name && (
              <span className="font-serif text-base font-semibold text-slate-100">{lang.autonym} · </span>
            )}
            {lang.name}, {lang.country} · {level.label}
          </p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          onClick={() => setFact(randomFact(fact))}
          className="inline-flex items-center gap-2 rounded-xl border border-ink-700 bg-ink-800 px-4 py-2.5 font-serif font-semibold text-slate-100 transition hover:border-orange-500/60"
        >
          <Shuffle className="h-4 w-4 text-orange-500" />
          Another one
        </button>
        <MeetLink lang={lang} onSelect={onSelect} />
      </div>
    </section>
  );
}

export function FactsView({ onSelect, onOpenGrid }: FactsViewProps) {
  return (
    <div className="mx-auto max-w-3xl pb-10">
      <h2 className="font-serif text-2xl font-semibold text-slate-100">Did you know?</h2>
      <p className="mt-2 text-sm text-slate-400">Titbits from the atlas. Each entry lists its sources.</p>

      <Spotlight onSelect={onSelect} />

      <JumpNav label="Themes" sections={FACT_THEMES} />

      {FACT_THEMES.map((theme) => {
        return (
          <section key={theme.id} aria-labelledby={sectionId(theme.id)} className="mt-10">
            <SectionHeading id={theme.id} title={theme.title} icon={ICONS[theme.id]} />
            <ul className="mt-2 divide-y divide-ink-600 border-t border-ink-600">
              {theme.facts.map((fact) => {
                const lang = languageOf(fact);
                if (!lang) return null;
                return (
                  <li key={fact.languageId} className="grid gap-x-6 gap-y-2 py-5 sm:grid-cols-[12rem_1fr]">
                    <p className="font-serif text-2xl font-semibold leading-tight text-slate-100">{fact.hook}</p>
                    <div>
                      <p className="text-base leading-relaxed text-slate-300">{fact.text}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                        <MeetLink lang={lang} onSelect={onSelect} />
                        {fact.trait && (
                          <GridLink
                            filters={{ ...defaultFilters(), trait: fact.trait }}
                            onOpen={onOpenGrid}
                            label={`Show languages with: ${fact.trait}`}
                            className="rounded-full border border-ink-600 px-2.5 py-1 text-xs text-slate-400 transition hover:border-orange-500/60 hover:text-slate-100"
                          >
                            {fact.trait}
                          </GridLink>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
