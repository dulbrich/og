import { useState, useMemo } from 'react'
import { translate } from './lib/translate.js'

const DIRECTIONS = {
  enToOg: { label: 'English → OG', from: 'English', to: 'OG', placeholder: 'Type some English here…' },
  ogToEn: { label: 'OG → English', from: 'OG', to: 'English', placeholder: 'Type some OG here…' },
}

export default function App() {
  const [direction, setDirection] = useState('enToOg')
  const [input, setInput] = useState('David and Olivia are only here.')
  const [copied, setCopied] = useState(false)
  const [showRules, setShowRules] = useState(false)

  // Live translation — the explicit Translate button below also triggers this.
  const output = useMemo(() => translate(input, direction), [input, direction])
  const meta = DIRECTIONS[direction]

  function swap() {
    setDirection((d) => (d === 'enToOg' ? 'ogToEn' : 'enToOg'))
    setInput(output) // feed the current result back in for an easy round-trip
    setCopied(false)
  }

  async function copyOutput() {
    if (!output) return
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard may be unavailable (e.g. non-secure context) — fail quietly.
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 font-display text-slate-800">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col px-4 py-8 sm:px-6 sm:py-12">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-indigo-700 sm:text-5xl">
            OG Translator
          </h1>
          <p className="mt-2 text-base text-slate-500 sm:text-lg">
            Translate English into <span className="font-semibold text-purple-600">OG</span>{' '}
            (pronounced <em>Oh-Gee</em>) — and back again.
          </p>
        </header>

        {/* Direction toggle */}
        <div className="mt-8 flex justify-center">
          <div
            role="group"
            aria-label="Translation direction"
            className="inline-flex rounded-full bg-white p-1 shadow-sm ring-1 ring-slate-200"
          >
            {Object.entries(DIRECTIONS).map(([key, d]) => (
              <button
                key={key}
                type="button"
                aria-pressed={direction === key}
                onClick={() => {
                  setDirection(key)
                  setCopied(false)
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition sm:px-5 ${
                  direction === key
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Translator panels */}
        <main className="mt-6 grid flex-1 grid-cols-1 gap-4 md:grid-cols-2">
          {/* Input */}
          <section className="flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <label htmlFor="input" className="mb-2 text-sm font-semibold text-slate-500">
              {meta.from}
            </label>
            <textarea
              id="input"
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
                setCopied(false)
              }}
              placeholder={meta.placeholder}
              className="min-h-[8rem] flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 text-lg leading-relaxed outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            />
            <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
              <span>{input.length} characters</span>
              {input && (
                <button
                  type="button"
                  onClick={() => setInput('')}
                  className="font-semibold text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>
          </section>

          {/* Output */}
          <section className="flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500">{meta.to}</span>
              <button
                type="button"
                onClick={copyOutput}
                disabled={!output}
                className="rounded-lg px-2.5 py-1 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:text-slate-300"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <output
              className="min-h-[8rem] flex-1 whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-indigo-50/40 p-3 text-lg leading-relaxed text-indigo-900"
              aria-live="polite"
            >
              {output || <span className="text-slate-300">Translation appears here…</span>}
            </output>
          </section>
        </main>

        {/* Actions */}
        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setInput((v) => v)} /* live-translates already; this re-affirms */
            className="w-full rounded-xl bg-indigo-600 px-8 py-3 text-base font-bold text-white shadow-md transition hover:bg-indigo-700 active:scale-[0.99] sm:w-auto"
          >
            Translate
          </button>
          <button
            type="button"
            onClick={swap}
            className="w-full rounded-xl bg-white px-6 py-3 text-base font-semibold text-indigo-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50 active:scale-[0.99] sm:w-auto"
          >
            ⇄ Swap direction
          </button>
        </div>

        {/* Rules */}
        <section className="mt-10">
          <button
            type="button"
            onClick={() => setShowRules((s) => !s)}
            aria-expanded={showRules}
            className="flex w-full items-center justify-between rounded-2xl bg-white px-5 py-4 text-left shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50"
          >
            <span className="text-lg font-bold text-slate-700">📖 How OG works &amp; how to use this app</span>
            <span className="text-2xl text-slate-400">{showRules ? '−' : '+'}</span>
          </button>

          {showRules && (
            <div className="mt-3 space-y-6 rounded-2xl bg-white p-5 text-slate-700 shadow-sm ring-1 ring-slate-200 sm:p-6">
              <div>
                <h2 className="text-lg font-bold text-indigo-700">The rules of OG</h2>
                <p className="mt-1 text-sm text-slate-500">
                  OG is built one word at a time. For each word:
                </p>
                <ol className="mt-3 list-decimal space-y-2 pl-5">
                  <li>
                    <strong>Reverse the spelling</strong> of the word.
                  </li>
                  <li>
                    If the original word started with a <strong>consonant</strong>, add{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-indigo-700">og</code>{' '}
                    to the end.
                  </li>
                  <li>
                    If the original word started with a <strong>vowel</strong> (a, e, i, o, u), add{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-purple-700">gog</code>{' '}
                    to the end instead.
                  </li>
                </ol>
              </div>

              <div>
                <h3 className="font-bold text-slate-700">Examples</h3>
                <ul className="mt-2 space-y-2 text-sm">
                  <li className="rounded-lg bg-slate-50 p-3">
                    <span className="font-semibold">David</span> → reverse to{' '}
                    <span className="font-mono">divad</span> → starts with a consonant, so add{' '}
                    <span className="font-mono">og</span> →{' '}
                    <span className="font-bold text-indigo-700">Divadog</span>
                  </li>
                  <li className="rounded-lg bg-slate-50 p-3">
                    <span className="font-semibold">Only</span> → reverse to{' '}
                    <span className="font-mono">ylno</span> → starts with a vowel, so add{' '}
                    <span className="font-mono">gog</span> →{' '}
                    <span className="font-bold text-purple-700">Ylnogog</span>
                  </li>
                </ul>
                <p className="mt-2 text-sm text-slate-500">
                  Capital letters are kept: a word that starts with a capital in English stays
                  capitalized in OG. Spaces and punctuation are left exactly as they are.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-slate-700">How to use this app</h3>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
                  <li>Pick a direction at the top: <strong>English → OG</strong> or <strong>OG → English</strong>.</li>
                  <li>Type or paste your text into the left box.</li>
                  <li>Press <strong>Translate</strong> — the result shows on the right (it also updates as you type).</li>
                  <li>Use <strong>Copy</strong> to grab the result, or <strong>⇄ Swap direction</strong> to translate it back.</li>
                </ol>
              </div>

              <div className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800 ring-1 ring-amber-100">
                <strong>One small note:</strong> turning OG back into English works for normal words,
                but OG can be a little ambiguous in rare cases (a few different English words can
                produce very similar OG words). If a translated-back word looks slightly off, that's
                why!
              </div>
            </div>
          )}
        </section>

        <footer className="mt-10 text-center text-xs text-slate-400">
          Made for OG speakers everywhere. 💜
        </footer>
      </div>
    </div>
  )
}
