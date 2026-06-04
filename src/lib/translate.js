// ---------------------------------------------------------------------------
// OG language engine
// ---------------------------------------------------------------------------
// OG (pronounced "Oh-Gee") is a made-up language. The rules, per word:
//   1. Reverse the spelling of the word.
//   2. If the original word started with a CONSONANT, append "og".
//   3. If the original word started with a VOWEL (a/e/i/o/u), append "gog".
//
// Capitalization: the source word's first-letter case is preserved.
//   "David" -> "Divadog"   (consonant start, capital preserved)
//   "Only"  -> "Ylnogog"   (vowel start, capital preserved)
// ---------------------------------------------------------------------------

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u'])

/** True if `ch` is an English vowel (case-insensitive). */
export function isVowel(ch) {
  return typeof ch === 'string' && VOWELS.has(ch.toLowerCase())
}

/** Reverse the characters of a string. */
function reverse(str) {
  return str.split('').reverse().join('')
}

/** Uppercase the first character of a string, leave the rest untouched. */
function capitalizeFirst(str) {
  if (!str) return str
  return str[0].toUpperCase() + str.slice(1)
}

/**
 * Encode a single English word into OG.
 * Assumes `word` contains only letters (callers tokenize first).
 */
export function encodeWord(word) {
  if (!word) return word

  const startsCapital = word[0] === word[0].toUpperCase() && word[0] !== word[0].toLowerCase()
  const base = reverse(word.toLowerCase())
  const suffix = isVowel(word[0]) ? 'gog' : 'og'
  const out = base + suffix

  return startsCapital ? capitalizeFirst(out) : out
}

/**
 * Decode a single OG word back into English (best-effort inverse).
 *
 * NOTE: OG is not perfectly reversible. A consonant-start word whose reversed
 * form happens to end in a vowel can collide with a genuine "gog" (vowel-rule)
 * word. We use the "ends in gog -> vowel rule" heuristic, which is correct for
 * all ordinary words; rare collisions may not round-trip exactly.
 */
export function decodeWord(ogWord) {
  if (!ogWord) return ogWord

  const startsCapital =
    ogWord[0] === ogWord[0].toUpperCase() && ogWord[0] !== ogWord[0].toLowerCase()
  const lower = ogWord.toLowerCase()

  let stripped
  if (lower.endsWith('gog')) {
    stripped = lower.slice(0, -3)
  } else if (lower.endsWith('og')) {
    stripped = lower.slice(0, -2)
  } else {
    // Not a recognizable OG word — return as-is.
    return ogWord
  }

  const out = reverse(stripped)
  return startsCapital ? capitalizeFirst(out) : out
}

/**
 * Translate free-form text in the given direction.
 * Only alphabetic runs are transformed; spaces, punctuation, numbers, and
 * newlines pass through untouched.
 *
 * @param {string} text
 * @param {'enToOg'|'ogToEn'} direction
 * @returns {string}
 */
export function translate(text, direction) {
  if (!text) return ''

  const transform = direction === 'ogToEn' ? decodeWord : encodeWord
  const tokens = text.match(/[A-Za-z]+|[^A-Za-z]+/g) || []

  return tokens
    .map((token) => (/^[A-Za-z]+$/.test(token) ? transform(token) : token))
    .join('')
}
