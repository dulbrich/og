import { useState, useMemo } from 'react'
import { translate } from './lib/translate.js'

const DIRECTIONS = {
  enToOg: { label: 'EN → OG', from: 'INPUT.en', to: 'OUTPUT.og', placeholder: 'type english here…' },
  ogToEn: { label: 'OG → EN', from: 'INPUT.og', to: 'OUTPUT.en', placeholder: 'type og here…' },
}

/** A bordered terminal-style panel with a header strip. */
function Panel({ title, right, children, className = '' }) {
  return (
    <div className={`border border-white/25 bg-black ${className}`}>
      <div className="flex items-center justify-between border-b border-white/25 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-white/60">
        <span>{title}</span>
        {right}
      </div>
      {children}
    </div>
  )
}

export default function App() {
  const [direction, setDirection] = useState('enToOg')
  const [input, setInput] = useState('David and Olivia are only here.')
  const [copied, setCopied] = useState(false)
  const [openSection, setOpenSection] = useState('rules') // 'rules' | 'about' | null

  // Live translation — the explicit TRANSLATE button also drives this.
  const output = useMemo(() => translate(input, direction), [input, direction])
  const meta = DIRECTIONS[direction]

  function swap() {
    setDirection((d) => (d === 'enToOg' ? 'ogToEn' : 'enToOg'))
    setInput(output)
    setCopied(false)
  }

  async function copyOutput() {
    if (!output) return
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard unavailable — fail quietly */
    }
  }

  function toggleSection(name) {
    setOpenSection((s) => (s === name ? null : name))
  }

  return (
    <div className="crt-scanlines min-h-screen bg-black font-mono text-white selection:bg-white selection:text-black">
      <div className="mx-auto flex min-h-screen max-w-4xl animate-flicker flex-col px-4 py-8 sm:px-6 sm:py-12">
        {/* Header */}
        <header className="border border-white/25">
          <div className="flex items-center gap-2 border-b border-white/25 px-3 py-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-white/50" />
            <span className="h-2.5 w-2.5 rounded-full border border-white/50" />
            <span className="h-2.5 w-2.5 rounded-full border border-white/50" />
            <span className="ml-2 text-xs uppercase tracking-[0.2em] text-white/50">
              og://translator
            </span>
          </div>
          <div className="px-4 py-6 sm:px-6 sm:py-8">
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              OG TRANSLATOR<span className="ml-1 inline-block w-[0.6ch] animate-blink">_</span>
            </h1>
            <p className="mt-3 text-sm text-white/60 sm:text-base">
              &gt; translate english into <span className="text-white">OG</span> (pronounced{' '}
              <span className="text-white">oh-gee</span>) — and back again.
            </p>
          </div>
        </header>

        {/* Direction toggle */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-xs uppercase tracking-[0.2em] text-white/40">mode:</span>
          <div role="group" aria-label="Translation direction" className="flex border border-white/25">
            {Object.entries(DIRECTIONS).map(([key, d], i) => (
              <button
                key={key}
                type="button"
                aria-pressed={direction === key}
                onClick={() => {
                  setDirection(key)
                  setCopied(false)
                }}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] transition ${
                  i === 1 ? 'border-l border-white/25' : ''
                } ${
                  direction === key
                    ? 'bg-white text-black'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Translator panels */}
        <main className="mt-4 grid flex-1 grid-cols-1 gap-4 md:grid-cols-2">
          {/* Input */}
          <Panel
            title={meta.from}
            right={
              input ? (
                <button
                  type="button"
                  onClick={() => setInput('')}
                  className="text-white/50 transition hover:text-white"
                >
                  [clear]
                </button>
              ) : null
            }
            className="flex flex-col"
          >
            <textarea
              id="input"
              aria-label={meta.from}
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
                setCopied(false)
              }}
              placeholder={meta.placeholder}
              spellCheck="false"
              className="min-h-[9rem] flex-1 resize-none bg-transparent p-3 text-base leading-relaxed text-white caret-white outline-none placeholder:text-white/30 sm:text-lg"
            />
            <div className="border-t border-white/15 px-3 py-1.5 text-xs text-white/40">
              {input.length} chars
            </div>
          </Panel>

          {/* Output */}
          <Panel
            title={meta.to}
            right={
              <button
                type="button"
                onClick={copyOutput}
                disabled={!output}
                className="text-white/60 transition hover:text-white disabled:text-white/20"
              >
                {copied ? '[copied]' : '[copy]'}
              </button>
            }
            className="flex flex-col"
          >
            <output
              aria-live="polite"
              className="min-h-[9rem] flex-1 whitespace-pre-wrap break-words p-3 text-base leading-relaxed text-white sm:text-lg"
            >
              {output || <span className="text-white/25">// translation appears here</span>}
            </output>
            <div className="border-t border-white/15 px-3 py-1.5 text-xs text-white/40">
              {output.length} chars
            </div>
          </Panel>
        </main>

        {/* Actions */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setInput((v) => v)}
            className="w-full border border-white bg-white px-8 py-3 text-sm font-bold uppercase tracking-[0.2em] text-black transition hover:bg-white/0 hover:text-white active:translate-y-px sm:w-auto"
          >
            ▸ Translate
          </button>
          <button
            type="button"
            onClick={swap}
            className="w-full border border-white/40 px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white/80 transition hover:border-white hover:text-white active:translate-y-px sm:w-auto"
          >
            ⇄ Swap
          </button>
        </div>

        {/* Rules */}
        <section className="mt-8">
          <button
            type="button"
            onClick={() => toggleSection('rules')}
            aria-expanded={openSection === 'rules'}
            className="flex w-full items-center justify-between border border-white/25 px-4 py-3 text-left transition hover:bg-white/5"
          >
            <span className="text-sm font-bold uppercase tracking-[0.2em]">&gt; rules.txt</span>
            <span className="text-white/50">{openSection === 'rules' ? '[ − ]' : '[ + ]'}</span>
          </button>

          {openSection === 'rules' && (
            <div className="space-y-6 border border-t-0 border-white/25 p-5 text-sm text-white/80 sm:p-6">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                  // the rules of OG
                </h2>
                <p className="mt-2 text-white/50">OG is built one word at a time. For each word:</p>
                <ol className="mt-3 list-decimal space-y-2 pl-5 marker:text-white/40">
                  <li>
                    <span className="text-white">Reverse the spelling</span> of the word.
                  </li>
                  <li>
                    If the word started with a <span className="text-white">consonant</span>, add{' '}
                    <code className="border border-white/30 px-1.5 py-0.5 text-white">og</code> to the
                    end.
                  </li>
                  <li>
                    If the word started with a <span className="text-white">vowel</span> (a, e, i, o,
                    u), add{' '}
                    <code className="border border-white/30 px-1.5 py-0.5 text-white">gog</code>{' '}
                    instead.
                  </li>
                </ol>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                  // examples
                </h3>
                <ul className="mt-2 space-y-2">
                  <li className="border border-white/15 p-3">
                    <span className="text-white">David</span> &rarr; reverse{' '}
                    <span className="text-white/60">divad</span> &rarr; consonant, add{' '}
                    <span className="text-white/60">og</span> &rarr;{' '}
                    <span className="font-bold text-white">Divadog</span>
                  </li>
                  <li className="border border-white/15 p-3">
                    <span className="text-white">Only</span> &rarr; reverse{' '}
                    <span className="text-white/60">ylno</span> &rarr; vowel, add{' '}
                    <span className="text-white/60">gog</span> &rarr;{' '}
                    <span className="font-bold text-white">Ylnogog</span>
                  </li>
                </ul>
                <p className="mt-2 text-white/50">
                  Capital letters are kept, and spaces / punctuation pass through untouched.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                  // how to use
                </h3>
                <ol className="mt-2 list-decimal space-y-1 pl-5 marker:text-white/40">
                  <li>
                    Pick a mode: <span className="text-white">EN → OG</span> or{' '}
                    <span className="text-white">OG → EN</span>.
                  </li>
                  <li>Type or paste your text into the input panel.</li>
                  <li>
                    Press <span className="text-white">▸ Translate</span> — output updates live as you
                    type.
                  </li>
                  <li>
                    Use <span className="text-white">[copy]</span> to grab it, or{' '}
                    <span className="text-white">⇄ Swap</span> to translate back.
                  </li>
                </ol>
              </div>

              <div className="border border-white/20 p-3 text-white/60">
                <span className="text-white">! note:</span> turning OG back into English works for
                normal words, but OG is slightly ambiguous in rare cases — a few words may not
                round-trip perfectly.
              </div>
            </div>
          )}
        </section>

        {/* About */}
        <section className="mt-4">
          <button
            type="button"
            onClick={() => toggleSection('about')}
            aria-expanded={openSection === 'about'}
            className="flex w-full items-center justify-between border border-white/25 px-4 py-3 text-left transition hover:bg-white/5"
          >
            <span className="text-sm font-bold uppercase tracking-[0.2em]">&gt; about.txt</span>
            <span className="text-white/50">{openSection === 'about' ? '[ − ]' : '[ + ]'}</span>
          </button>

          {openSection === 'about' && (
            <div className="border border-t-0 border-white/25 p-5 text-sm sm:p-6">
              <p className="leading-relaxed text-white/80">
                <span className="text-white/40">$</span> OG was made by{' '}
                <span className="font-bold text-white">Harvey Ulbrich</span> in{' '}
                <span className="font-bold text-white">2026</span> at the age of{' '}
                <span className="font-bold text-white">7</span>.
              </p>
            </div>
          )}
        </section>

        <footer className="mt-8 border-t border-white/15 pt-4 text-center text-xs uppercase tracking-[0.2em] text-white/30">
          OG language — est. 2026
        </footer>
      </div>
    </div>
  )
}
