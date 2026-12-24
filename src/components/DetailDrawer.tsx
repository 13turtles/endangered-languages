import { useEffect, useState } from 'react';
import {
  X,
  MapPin,
  Users,
  Layers,
  Info,
  Sparkles,
  ScrollText,
  BookCheck,
  Network,
} from 'lucide-react';
import type { LanguageData } from '@/data/types';
import { EGIDS_CONFIG, LAST_CHECKED } from '@/data/types';
import { formatSpeakers, DECLINE_CATEGORY_COLORS } from '@/lib/stats';
import { termForTrait, termId } from '@/data/glossary';
import { defaultFilters, type FilterState } from '@/lib/filters';
import { familyGroup, relatedTo } from '@/lib/families';
import { languageHref, pathFor } from '@/lib/routes';
import { AppLink } from './AppLink';
import { EgidsBadge } from './EgidsBadge';
import { GridLink } from './GridLink';

interface DetailDrawerProps {
  language: LanguageData | null;
  onClose: () => void;
  onOpenGrid: (f: FilterState) => void;
  onOpenTerm: (anchor: string) => void;
  onSelect: (lang: LanguageData) => void;
}

export function DetailDrawer({ language, onClose, onOpenGrid, onOpenTerm, onSelect }: DetailDrawerProps) {
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    if (!language) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [language, onClose]);

  if (!language) return null;

  const cfg = EGIDS_CONFIG[language.egidsLevel];
  const related = relatedTo(language);
  const group = familyGroup(language);

  return (
    <div className="fixed inset-0 z-1100">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-xs animate-fadeIn"
        onClick={onClose}
      />

      {/* Panel */}
      <aside role="dialog" aria-modal="true" aria-label={`${language.name} details`} className="absolute right-0 top-0 flex h-full w-full max-w-[460px] flex-col border-l border-ink-700 bg-ink-900 shadow-2xl animate-slideIn">
        {/* Accent stripe */}
        <div className="h-1 w-full" style={{ backgroundColor: cfg.hex }} />

        {/* Header */}
        <div className="relative px-5 pb-4 pt-5">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-ink-700 hover:text-slate-100"
            aria-label="Close"
          >
            <X className="h-4.5 w-4.5" />
          </button>

          <div className="mb-3 flex flex-wrap items-center gap-2 pr-10">
            <EgidsBadge level={language.egidsLevel} />
            <div className="relative">
              <button
                onClick={() => setShowInfo((s) => !s)}
                className="grid h-6 w-6 place-items-center rounded-full text-slate-400 ring-1 ring-ink-600 transition hover:text-slate-100"
                aria-label="EGIDS info"
              >
                <Info className="h-3.5 w-3.5" />
              </button>
              {showInfo && (
                <div className="absolute left-0 top-8 z-10 w-72 rounded-xl border border-ink-600 bg-ink-800 p-3 text-xs text-slate-300 shadow-xl">
                  <p className="mb-1 font-semibold text-slate-100">EGIDS Level {cfg.level}: {cfg.label}</p>
                  <p>{cfg.description}</p>
                  <button
                    onClick={() => setShowInfo(false)}
                    className="mt-2 text-slate-500 hover:text-slate-300"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>

          <h2 className="font-serif text-2xl font-semibold leading-tight text-slate-50">
            {language.name}
          </h2>
          {language.autonym && (
            <p className="mt-0.5 text-sm italic text-slate-400">{language.autonym}</p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-slate-500" />
              {language.country}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-slate-500" />
              {language.family}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-slate-500" />
              {formatSpeakers(language.speakerCount)}
            </span>
          </div>
        </div>

        <div className="h-px w-full bg-ink-700/70" />

        {/* Scroll body */}
        <div key={language.id} className="relative flex-1 overflow-y-auto px-5 py-4">
          {/* Summary */}
          <section className="mb-5">
            <h3 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <ScrollText className="h-3.5 w-3.5" />
              Overview
            </h3>
            {language.short ? (
              <p className="text-sm leading-relaxed text-slate-400">
                This is a short entry, generated from Glottolog and ELCat. It has not been researched
                individually, so it has no description or speaker figure.
              </p>
            ) : (
              <p className="text-sm leading-relaxed text-slate-300">{language.summary}</p>
            )}
          </section>

          {/* Characteristics */}
          {language.characteristics.length > 0 && (
            <section className="mb-5">
              <h3 className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Layers className="h-3.5 w-3.5" />
                Linguistic Characteristics
              </h3>
              <div className="flex flex-wrap gap-2">
                {language.characteristics.map((c) => {
                  const chip = 'rounded-lg border border-ink-600/70 bg-ink-800/80 px-2.5 py-1.5 text-xs text-slate-300';
                  const term = termForTrait(c);
                  if (!term) return <span key={c} className={chip}>{c}</span>;
                  const id = termId(term.term);
                  return (
                    <AppLink
                      key={c}
                      href={`${pathFor('glossary', window.location.pathname)}#${id}`}
                      onOpen={() => onOpenTerm(id)}
                      className={`${chip} transition hover:border-orange-500/60 hover:text-slate-100`}
                      label={`${c}: see the glossary`}
                    >
                      {c} →
                    </AppLink>
                  );
                })}
              </div>
            </section>
          )}

          {/* Reasons for decline */}
          {language.reasonsForDecline.length > 0 && (
            <section className="mb-5">
              <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Info className="h-3.5 w-3.5" />
                Causes of Decline
              </h3>
              <div className="space-y-3">
                {language.reasonsForDecline.map((reason, i) => (
                  <div
                    key={i}
                    className="relative rounded-xl border border-ink-700/70 bg-ink-800/60 p-3.5 pl-4"
                  >
                    <div
                      className="absolute left-0 top-3.5 bottom-3.5 w-1 rounded-full"
                      style={{ backgroundColor: DECLINE_CATEGORY_COLORS[reason.category] }}
                    />
                    <p className="mb-1 text-xs font-semibold text-slate-200">
                      <GridLink
                        filters={{ ...defaultFilters(), cause: reason.category }}
                        onOpen={onOpenGrid}
                        className="underline decoration-ink-600 underline-offset-2 hover:decoration-orange-500"
                        label={`${reason.category}: show all languages with this cause`}
                      >
                        {reason.category} →
                      </GridLink>
                    </p>
                    <p className="text-sm leading-relaxed text-slate-400">{reason.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Revitalization */}
          {language.revitalizationEfforts && (
            <section className="mb-2">
              <h3 className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Sparkles className="h-3.5 w-3.5" />
                Revitalization Efforts
              </h3>
              <div className="rounded-xl border border-emerald-700/30 bg-emerald-950/20 p-3.5">
                <p className="text-sm leading-relaxed text-slate-300">
                  {language.revitalizationEfforts}
                </p>
              </div>
            </section>
          )}

          {/* Related languages */}
          {related.length > 0 && (
            <section className="mt-5">
              <h3 className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Network className="h-3.5 w-3.5" />
                Related Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {related.slice(0, 6).map((l) => (
                  <AppLink
                    key={l.id}
                    href={languageHref(l, window.location.pathname)}
                    onOpen={() => onSelect(l)}
                    className="rounded-lg border border-ink-600/70 bg-ink-800/80 px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-orange-500/60 hover:text-slate-100"
                  >
                    {l.name} →
                  </AppLink>
                ))}
              </div>
              <p className="mt-2.5 text-xs">
                <GridLink
                  filters={{ ...defaultFilters(), family: group }}
                  onOpen={onOpenGrid}
                  className="text-slate-400 underline hover:text-slate-200"
                >
                  All {related.length + 1} {group} languages in the atlas
                </GridLink>
              </p>
            </section>
          )}

          {/* Sources */}
          <section className="mt-5 border-t border-ink-700/70 pt-4">
            <h3 className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <BookCheck className="h-3.5 w-3.5" />
              Sources
            </h3>
            <dl className="space-y-2 text-xs leading-relaxed text-slate-400">
              <div>
                <dt className="font-semibold text-slate-300">Endangerment level</dt>
                <dd>
                  {language.levelSource}
                  {language.levelSource.includes('Glottolog') && (
                    <>
                      {' · '}
                      <a className="underline hover:text-slate-200" href={`https://glottolog.org/resource/languoid/id/${language.glottocode}`} target="_blank" rel="noopener noreferrer">
                        Glottolog entry
                      </a>
                    </>
                  )}
                  {language.short && (
                    <>
                      {' · '}
                      <a className="underline hover:text-slate-200" href="https://zenodo.org/records/10794044" target="_blank" rel="noopener noreferrer">
                        ELCat v2024
                      </a>
                    </>
                  )}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-300">Language family</dt>
                {/* Glottolog counts Haida as a small family of its own. */}
                <dd>{language.id === 'nuu-chah-nulth-8a' ? 'Wikipedia' : 'Glottolog 5.4'}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-300">Speaker figure</dt>
                <dd>{language.speakerSource ?? (language.short ? 'not collected for short entries' : 'no reliable source found')}</dd>
              </div>
              {language.lastSpeaker && (
                <div>
                  <dt className="font-semibold text-slate-300">Last speaker</dt>
                  <dd>
                    {[language.lastSpeaker.name, language.lastSpeaker.year ?? language.lastSpeaker.about]
                      .filter(Boolean)
                      .join(', ')}{' '}
                    (Wikipedia)
                  </dd>
                </div>
              )}
              {language.wikipedia && (
                <div>
                  <dt className="font-semibold text-slate-300">Text</dt>
                  <dd>
                    Checked against{' '}
                    <a className="underline hover:text-slate-200" href={language.wikipedia} target="_blank" rel="noopener noreferrer">
                      Wikipedia
                    </a>{' '}
                    (CC BY-SA 4.0); not every claim is confirmed.
                  </dd>
                </div>
              )}
              {language.characteristics.length > 0 && (
                <div>
                  <dt className="font-semibold text-slate-300">Characteristics</dt>
                  <dd>Supported by Glottolog, WALS, Grambank, PHOIBLE or the Wikipedia article.</dd>
                </div>
              )}
              <div>
                <dt className="font-semibold text-slate-300">Not checked</dt>
                <dd>{language.short ? 'Country and map position (as Glottolog gives them).' : 'Native name, country and map position.'}</dd>
              </div>
            </dl>
            <p className="mt-3 text-[11px] text-slate-500">
              Last checked {LAST_CHECKED}.{' '}
              <span className="font-mono text-[10px]">glottocode: {language.glottocode}</span>
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="border-t border-ink-700/70 px-5 py-3">
          <p className="text-[11px] text-slate-500">
            Data modeled on the EGIDS framework (Lewis & Simons, 2010).
          </p>
        </div>
      </aside>
    </div>
  );
}
