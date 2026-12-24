import { Map, Globe2, BarChart3, ExternalLink, ArrowRight, Lightbulb, BookOpen, Shuffle } from 'lucide-react';
import { EGIDS_CONFIG, EGIDS_ORDER, LAST_CHECKED } from '@/data/types';
import { LANGUAGES } from '@/data/languages';
import { SHORTFALL } from '@/data/short-languages';
import type { ViewMode } from '@/components/Header';
import { pathFor, rootPath } from '@/lib/routes';
import { SpeechBubbles } from '@/components/SpeechBubbles';

const REPO_URL = import.meta.env.VITE_REPO_URL;

const CARDS = [
  { view: 'map', title: 'Map', text: 'Wander the world and see where each language lives.', icon: Map },
  { view: 'list', title: 'Grid', text: 'Flip through them one by one, with their own names.', icon: Globe2 },
  { view: 'analytics', title: 'Analytics', text: 'The big picture: how endangered, where, and why.', icon: BarChart3 },
  { view: 'facts', title: 'Did you know?', text: 'Titbits: two vowels, clay tablets and a rock band.', icon: Lightbulb },
  { view: 'glossary', title: 'Glossary', text: 'Ergative what? The terms in plain words.', icon: BookOpen },
] as const;

const FULL_COUNT = LANGUAGES.filter((l) => !l.short).length;

interface HomeViewProps {
  count: number;
  onNavigate: (v: ViewMode) => void;
  onSurprise: () => void;
}

export function HomeView({ count, onNavigate, onSurprise }: HomeViewProps) {
  return (
    <div className="mx-auto max-w-3xl pb-10">
      <section className="flex flex-col-reverse items-center gap-6 py-6 sm:flex-row sm:py-10">
        <div className="min-w-0 flex-1">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-slate-100 sm:text-4xl sm:leading-10">
            Some words are on their last legs. Come meet them.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            {count} languages that are threatened, fading, asleep or gone: where they are from, and for
            many of them who speaks them, what happened and who is bringing them back.
          </p>
          <button
            onClick={onSurprise}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-ink-700 bg-ink-800 px-4 py-2.5 font-serif font-semibold text-slate-100 transition hover:border-orange-500/60"
          >
            <Shuffle className="h-4 w-4 text-orange-500" />
            Surprise me
          </button>
        </div>
        <SpeechBubbles />
      </section>

      <nav aria-label="Explore" className="grid gap-3 sm:grid-cols-6">
        {CARDS.map(({ view, title, text, icon: Icon }, i) => (
          <a
            key={view}
            href={pathFor(view, window.location.pathname)}
            onClick={(e) => {
              // Leave new-tab and new-window clicks to the browser.
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              onNavigate(view);
            }}
            className={`group rounded-2xl border border-ink-700 bg-ink-800 p-4 transition hover:-translate-y-0.5 hover:border-orange-500/60 hover:shadow-lg ${i < 3 ? 'sm:col-span-2' : 'sm:col-span-3'}`}
          >
            <div className="flex items-center justify-between">
              <Icon className="h-6 w-6 text-orange-500" />
              <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-orange-500" />
            </div>
            <div className="mt-2 font-serif text-lg font-semibold text-slate-100">{title}</div>
            <p className="mt-1 text-sm text-slate-400">{text}</p>
          </a>
        ))}
      </nav>

      <section className="mt-8 rounded-2xl border border-orange-500/40 bg-orange-500/10 p-4">
        <p className="text-sm leading-relaxed text-slate-200">
          <strong>Put together on a best-effort basis.</strong> The aim is to show only what can be
          traced to a published source. Each entry lists its sources and what has not been checked
          (last checked {LAST_CHECKED}). Spotted a mistake, or see something differently?{' '}
          <a className="underline" href={`${REPO_URL}/issues`} target="_blank" rel="noopener noreferrer">
            Open an issue on GitHub
          </a>
          .
        </p>
      </section>

      <section className="mt-8">
        <h3 className="mb-3 font-serif text-base font-semibold text-slate-100">What does endangered language mean?</h3>
          <p className="text-sm leading-relaxed text-slate-300">
            The{' '}
            <strong className="text-slate-100">
              Expanded Graded Intergenerational Disruption Scale (EGIDS)
            </strong>{' '}
            was developed by linguists M. Paul Lewis and Gary F. Simons to classify the
            world's languages by how effectively they are passed down between generations (Lewis
            &amp; Simons, 2010, <em>Assessing endangerment</em>). It is used by <em>Ethnologue</em>{' '}
            to assess how close a language is to extinction.{' '}
            <a
              className="underline hover:text-slate-100"
              href="https://en.wikipedia.org/wiki/Expanded_Graded_Intergenerational_Disruption_Scale"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn more
              <ExternalLink className="ml-1 inline h-3 w-3" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            This atlas focuses on levels{' '}
            <strong className="text-slate-100">6b through 10</strong>, languages that are
            threatened, shifting, moribund, nearly extinct, dormant, or fully extinct.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            <strong className="text-slate-100">It is a selection, not a complete list.</strong> Glottolog
            5.4 rates about 5,000 languages as threatened or worse. The atlas has {count} entries, nearly
            all from that group: {FULL_COUNT} full entries, researched one by one, and {count - FULL_COUNT} short
            ones, generated from Glottolog and the Catalogue of Endangered Languages (ELCat) where both
            give the same level. The aim is to cover 30% of each world area and endangerment level
            {SHORTFALL > 0 && `; under this rule ${SHORTFALL} languages are still missing from that`}.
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
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-full"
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

          {/* Data & sources */}
          <h3 className="mt-6 font-serif text-base font-semibold text-slate-100">Data &amp; sources</h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            <strong className="text-slate-200">This data is not fully verified.</strong>{' '}
            Speaker counts, EGIDS levels, coordinates and descriptions may be wrong; please do not
            cite them. Most language codes were corrected against, and most endangerment levels are taken from,{' '}
            <a className="underline hover:text-slate-200" href="https://glottolog.org" target="_blank" rel="noopener noreferrer">Glottolog 5.4</a>{' '}
            (Hammarstr&ouml;m et al.,{' '}
            <a className="underline hover:text-slate-200" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>;
            its endangerment status is mapped onto the EGIDS levels; each entry names the source of its level or says it is not confirmed). Each speaker figure names its source on the entry, and shows as unknown where none was found. Those marked &ldquo;ELCat&rdquo; come from the{' '}
            <a className="underline hover:text-slate-200" href="https://zenodo.org/records/10794044" target="_blank" rel="noopener noreferrer">Catalogue of Endangered Languages</a>{' '}
            (v2024, CC BY 4.0; a range is stored as its midpoint). Characteristic tags are shown only where Glottolog,{' '}
            <a className="underline hover:text-slate-200" href="https://wals.info" target="_blank" rel="noopener noreferrer">WALS</a>,{' '}
            <a className="underline hover:text-slate-200" href="https://grambank.clld.org" target="_blank" rel="noopener noreferrer">Grambank</a> or{' '}
            <a className="underline hover:text-slate-200" href="https://phoible.org" target="_blank" rel="noopener noreferrer">PHOIBLE</a>{' '}
            (all CC BY 4.0) or the linked Wikipedia article supports them.
            Short entries take their name, level, family, country and map position from Glottolog, with no
            text. Their speaker figures come from ELCat, and are left out where unclear or at odds with
            the level. In full entries, summaries, causes of decline and revitalisation notes were checked against the{' '}
            <a className="underline hover:text-slate-200" href="https://www.wikipedia.org" target="_blank" rel="noopener noreferrer">Wikipedia</a>{' '}
            article linked on each entry, and what it did not support was cut or rewritten (
            <a className="underline hover:text-slate-200" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>). An entry with no cause or revitalisation note means none was confirmed, not that none exists.
            Native names, countries and map positions have not been checked.
            For authoritative figures see{' '}
            <a className="underline hover:text-slate-200" href="https://www.ethnologue.com" target="_blank" rel="noopener noreferrer">Ethnologue</a>{' '}
            and the{' '}
            <a className="underline hover:text-slate-200" href="https://www.unesco.org/languages-atlas/" target="_blank" rel="noopener noreferrer">UNESCO Atlas of the World&rsquo;s Languages in Danger</a>.
            Map tiles &copy; OpenStreetMap contributors, loaded from OpenStreetMap&rsquo;s servers
            (your IP address is shared with them when the map loads). See the{' '}
            <a className="underline hover:text-slate-200" href={`${rootPath(window.location.pathname)}privacy.html`}>privacy notice</a>.
          </p>
      </section>

      <footer className="mt-8 border-t border-ink-700 pt-4 text-xs leading-relaxed text-slate-500">
        <p>
          A private, non-commercial hobby project, inspired by Sophia Smith Galer&rsquo;s book{' '}
          <a
            className="underline hover:text-slate-300"
            href="https://www.williamcollinsbooks.co.uk/products/how-to-kill-a-language-power-resistance-and-the-race-to-save-our-words-sophia-smith-galer-9780008723729/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <em>How to Kill a Language</em>
            <ExternalLink className="ml-1 inline h-3 w-3" />
          </a>
          . Not affiliated with the author or publisher.
        </p>
      </footer>
    </div>
  );
}
