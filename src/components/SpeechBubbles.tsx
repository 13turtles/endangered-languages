import { LANGUAGES } from '@/data/languages';
import { EGIDS_CONFIG } from '@/data/types';

// One language per EGIDS level; the more endangered, the fainter the bubble.
// left is a percentage so the cluster shrinks with narrow screens.
const BUBBLES = [
  { name: 'Navajo', left: 0, top: 8, opacity: 1 },
  { name: 'Hawaiian', left: 48, top: 0, opacity: 0.92 },
  { name: 'Irish', left: 58, top: 64, opacity: 0.84 },
  { name: 'Ainu', left: 8, top: 60, opacity: 0.76 },
  { name: 'Livonian', left: 4, top: 124, opacity: 0.66 },
  { name: 'Hittite', left: 54, top: 130, opacity: 0.56 },
];

export function SpeechBubbles() {
  return (
    <ul aria-label="Some of the languages, in their own words" className="relative h-44 w-full max-w-[340px] shrink-0 sm:w-72">
      {BUBBLES.map(({ name, left, top, opacity }, i) => {
        const lang = LANGUAGES.find((l) => l.name === name);
        if (!lang) return null;
        const level = EGIDS_CONFIG[lang.egidsLevel];
        return (
          <li
            key={name}
            title={`${name}: ${level.label}`}
            className={`absolute whitespace-nowrap rounded-2xl rounded-bl-xs border-2 bg-ink-800 px-3 py-1.5 text-slate-100 motion-safe:animate-float ${
              lang.egidsLevel === '10' ? 'border-dashed' : ''
            }`}
            style={{ left: `${left}%`, top, opacity, borderColor: level.hex, animationDelay: `${i * -0.9}s` }}
          >
            {lang.autonym || lang.name}
          </li>
        );
      })}
    </ul>
  );
}
