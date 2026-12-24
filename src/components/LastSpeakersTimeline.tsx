import type { LanguageData } from '@/data/types';
import { EGIDS_CONFIG } from '@/data/types';
import { languageHref } from '@/lib/routes';
import { AppLink } from './AppLink';

// Decades from here on each get a column; anything earlier shares the first one.
const FIRST_DECADE = 1920;

interface TimelineProps {
  languages: LanguageData[];
  onSelect: (lang: LanguageData) => void;
}

/** When the languages that have fallen silent lost their last speaker. */
export function LastSpeakersTimeline({ languages, onSelect }: TimelineProps) {
  const silent = languages.filter((l) => !l.short && (l.egidsLevel === '9' || l.egidsLevel === '10') && !l.speakerCount);
  const dated = silent
    .filter((l) => l.lastSpeaker?.year !== undefined)
    .sort((a, b) => a.lastSpeaker!.year! - b.lastSpeaker!.year!);
  const rough = silent.filter((l) => l.lastSpeaker?.about);
  const undated = silent.length - dated.length - rough.length;

  const latest = Math.floor(Math.max(FIRST_DECADE, ...dated.map((l) => l.lastSpeaker!.year!)) / 10) * 10;
  const columns = [
    { label: `Before ${FIRST_DECADE}`, languages: dated.filter((l) => l.lastSpeaker!.year! < FIRST_DECADE) },
    // Empty decades stay, so distances along the axis are true to time.
    ...Array.from({ length: (latest - FIRST_DECADE) / 10 + 1 }, (_, i) => {
      const decade = FIRST_DECADE + i * 10;
      return {
        label: `${decade}s`,
        languages: dated.filter((l) => Math.floor(l.lastSpeaker!.year! / 10) * 10 === decade),
      };
    }),
  ];

  const chip = (l: LanguageData, when: string | number) => (
    <AppLink
      key={l.id}
      href={languageHref(l, window.location.pathname)}
      onOpen={() => onSelect(l)}
      label={l.lastSpeaker?.name ? `${l.name}: ${l.lastSpeaker.name}, ${when}` : `${l.name}: ${when}`}
      className="rounded-md border border-l-4 border-ink-700 bg-ink-800 px-1.5 py-1 text-[11px] leading-tight text-slate-200 transition hover:bg-ink-700"
      style={{ borderLeftColor: EGIDS_CONFIG[l.egidsLevel].hex }}
    >
      <span className="block font-medium">{l.name}</span>
      <span className="block font-mono text-[10px] text-slate-500">{when}</span>
    </AppLink>
  );

  if (silent.length === 0) {
    return <p className="pt-2 text-xs text-slate-500">No shown full entry is for a language that has fallen silent.</p>;
  }

  return (
    <div className="pt-3">
      {/* A list by decade on narrow screens, columns along a time axis on wide ones. */}
      {dated.length > 0 && (
        <ol className="flex flex-col gap-2 xl:flex-row xl:items-end xl:gap-1">
          {columns.map((column) => (
            <li
              key={column.label}
              className={`flex min-w-0 gap-2 xl:flex-1 xl:flex-col xl:gap-1 ${column.languages.length ? '' : 'hidden xl:flex'}`}
            >
              <div className="flex min-w-0 flex-1 flex-wrap gap-1 xl:order-1 xl:flex-none xl:flex-col-reverse">
                {column.languages.map((l) => chip(l, l.lastSpeaker!.year!))}
              </div>
              <div className="order-first w-20 shrink-0 text-[10px] font-semibold text-slate-500 xl:order-2 xl:w-auto xl:border-t xl:border-ink-600 xl:pt-1 xl:text-center">
                {column.label}
              </div>
            </li>
          ))}
        </ol>
      )}

      {rough.length > 0 && (
        <div className="mt-4">
          <p className="mb-1.5 text-[11px] font-semibold text-slate-400">No exact year</p>
          <div className="flex flex-wrap gap-1">{rough.map((l) => chip(l, l.lastSpeaker!.about!))}</div>
        </div>
      )}

      <p className="mt-3 border-t border-ink-700/50 pt-2 text-[10px] text-slate-500">
        Dates from each language&rsquo;s Wikipedia article. Silent languages with no date there: {undated}. This
        shows the languages in this atlas, not how fast languages are lost worldwide.
      </p>
    </div>
  );
}
