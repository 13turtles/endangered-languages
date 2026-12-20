import { X, ExternalLink, BookOpen } from 'lucide-react';
import { EGIDS_CONFIG, EGIDS_ORDER } from '@/data/types';

interface IntroBannerProps {
  onClose: () => void;
}

export function IntroBanner({ onClose }: IntroBannerProps) {
  return (
    <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/55 backdrop-blur-sm animate-fadeIn" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-ink-700 bg-ink-800 shadow-2xl animate-riseIn">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-ink-700 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-yellow-400" />
            <h2 className="font-serif text-lg font-semibold text-slate-100">The EGIDS Scale</h2>
          </div>
          <button
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-ink-700 hover:text-slate-100"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[60vh] overflow-y-auto px-5 py-4">
          <p className="text-sm leading-relaxed text-slate-300">
            The{' '}
            <strong className="text-slate-100">
              Expanded Graded Intergenerational Disruption Scale (EGIDS)
            </strong>{' '}
            was developed by linguists M. Paul Lewis and Gary F. Simons in 2010 to classify the
            world's languages by how effectively they are passed down between generations. It is
            used by <em>Ethnologue</em> and the UNESCO Atlas of the World's Languages in Danger to
            assess how close a language is to extinction.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            This atlas focuses on levels{' '}
            <strong className="text-slate-100">6b through 10</strong> — languages that are
            threatened, shifting, moribund, nearly extinct, dormant, or fully extinct.
          </p>

          {/* Level table */}
          <div className="mt-4 space-y-2">
            {EGIDS_ORDER.map((lvl) => {
              const cfg = EGIDS_CONFIG[lvl];
              return (
                <div
                  key={lvl}
                  className="flex items-start gap-3 rounded-lg border border-ink-700/60 bg-ink-900/40 p-3"
                >
                  <span
                    className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 rounded-full"
                    style={{ backgroundColor: cfg.hex, boxShadow: `0 0 6px ${cfg.hex}66` }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-sm font-semibold text-slate-100">
                        Level {lvl}
                      </span>
                      <span className="text-sm font-medium text-slate-200">{cfg.label}</span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      {cfg.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer with Wikipedia link */}
        <div className="flex items-center justify-between gap-3 border-t border-ink-700 px-5 py-3.5">
          <p className="text-[11px] text-slate-500">
            Lewis, M. P. &amp; Simons, G. F. (2010). Assessing endangerment.
          </p>
          <a
            href="https://en.wikipedia.org/wiki/Expanded_Graded_Intergenerational_Disruption_Scale"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-lg bg-slate-200 px-3.5 py-2 text-xs font-semibold text-ink-900 transition hover:opacity-90"
          >
            Learn more
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
