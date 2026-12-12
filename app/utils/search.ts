type SearchField = ReturnType<typeof indexField>
type SearchTerm = ReturnType<typeof queryTerm>

const englishKeys = "`qwertyuiop[]asdfghjkl;'zxcvbnm,./"
const russianKeys = 'ёйцукенгшщзхъфывапролджэячсмитьбю.'
const latinLetters: Record<string, string> = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  е: 'e',
  ё: 'yo',
  ж: 'zh',
  з: 'z',
  и: 'i',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'kh',
  ц: 'c',
  ч: 'ch',
  ш: 'sh',
  щ: 'shch',
  ъ: '',
  ы: 'y',
  ь: '',
  э: 'e',
  ю: 'yu',
  я: 'ya'
}

function switchLayout(text: string, from: string, to: string) {
  return Array.from(text, (char) => {
    const key = from.indexOf(char)
    return key < 0 ? char : to.charAt(key)
  }).join('')
}

function romanize(text: string) {
  return text.replace(/[а-яё]/g, (letter) => latinLetters[letter] ?? letter)
}

function words(text: string) {
  return (
    text
      .normalize('NFKC')
      .toLowerCase()
      .replaceAll('ё', 'е')
      .match(/[\p{L}\p{N}]+/gu) ?? []
  )
}

export function indexField(text: string, priority: number) {
  const tokens = words(text)
  const compact = tokens.join('')
  const latinTokens = tokens.filter((token) => /[а-я]/.test(token)).map(romanize)
  return {
    priority,
    compact,
    tokens: [...new Set([...tokens, ...latinTokens, compact])],
    romanized: latinTokens.length ? romanize(compact) : '',
    // A Latin rendering of a mistyped keyboard layout: what → црфе → crfe.
    keyboardSpellings: tokens
      .filter((token) => /^[a-z]{4,}$/.test(token))
      .map((token) => romanize(switchLayout(token, englishKeys, russianKeys)))
  }
}

function latinSpellings(literal: string) {
  if (literal.length < 3 || !/[а-я]/.test(literal)) return []

  // Keep results visible while typing «моуш», «моуше», «моушен» or «моушн».
  const spoken = literal
    .replace(/оуш[еэио]?н?/g, 'otion')
    .replace(/ш[еэио]?н/g, 'tion')
    .replaceAll('оу', 'o')
    .replaceAll('ай', 'i')
    .replaceAll('дж', 'j')
    .replaceAll('х', 'h')
  return [...new Set([romanize(literal), romanize(spoken)])].filter((word) => word.length >= 3)
}

function queryTerm(raw: string) {
  const literal = words(raw).join('')
  const layouts = [
    switchLayout(raw, englishKeys, russianKeys),
    switchLayout(raw, russianKeys, englishKeys)
  ]
    .map((text) => words(text).join(''))
    .filter((text) => text && text !== literal)
  return { literal, layouts: [...new Set(layouts)], latin: latinSpellings(literal) }
}

export function searchTerms(query: string) {
  const parts = query
    .normalize('NFKC')
    .toLowerCase()
    .trim()
    .replace(/^https?:\/\/(?:www\.)?/, '')
    .split(/\s+/u)
  // Single letters separated by spaces can spell a single name or address.
  const terms =
    parts.length > 1 && parts.every((part) => /^[\p{L}\p{N}]$/u.test(part))
      ? [parts.join('')]
      : parts
  return terms.map(queryTerm).filter((term) => term.literal)
}

// Restricted Damerau–Levenshtein distance to a word prefix, including adjacent swaps.
function matchesWithTypo(term: string, token: string) {
  if (term.length < 4 || term.length > 48) return false
  const limit = term.length < 8 ? 1 : 2
  if (token.length < term.length - limit) return false

  const width = Math.min(token.length, term.length + limit)
  let previous = Array.from({ length: width + 1 }, (_, i) => i)
  let older = previous
  for (let i = 1; i <= term.length; i++) {
    const row = [i]
    for (let j = 1; j <= width; j++) {
      const same = term[i - 1] === token[j - 1]
      let distance = Math.min(previous[j]! + 1, row[j - 1]! + 1, previous[j - 1]! + Number(!same))
      if (i > 1 && j > 1 && term[i - 1] === token[j - 2] && term[i - 2] === token[j - 1]) {
        distance = Math.min(distance, older[j - 2]! + 1)
      }
      row.push(distance)
    }
    if (Math.min(...row) > limit) return false
    older = previous
    previous = row
  }
  return previous.slice(term.length - limit).some((distance) => distance <= limit)
}

function fieldScore(field: SearchField, { literal, layouts, latin }: SearchTerm) {
  if (field.compact === literal) return field.priority
  if (field.compact.includes(literal)) return 1 + field.priority
  if (layouts.some((layout) => field.compact.includes(layout))) return 3 + field.priority
  if (literal.length >= 3 && field.romanized.includes(literal)) return 4 + field.priority
  if (latin.some((word) => field.compact.includes(word))) return 4 + field.priority
  if (literal.length >= 4 && field.keyboardSpellings.some((word) => word.startsWith(literal)))
    return 5 + field.priority
  if (field.tokens.some((token) => matchesWithTypo(literal, token))) return 6 + field.priority
  if (layouts.some((layout) => field.tokens.some((token) => matchesWithTypo(layout, token))))
    return 7 + field.priority
  if (latin.some((word) => field.tokens.some((token) => matchesWithTypo(word, token))))
    return 8 + field.priority
  return Infinity
}

export function searchScore(fields: SearchField[], terms: SearchTerm[]) {
  let score = 0
  for (const term of terms) {
    let best = Infinity
    for (const field of fields) {
      if (field.priority < best) best = Math.min(best, fieldScore(field, term))
    }
    if (!Number.isFinite(best)) return Infinity
    score += best
  }
  return score
}

export function createSearchIndex<T>(items: T[], getFields: (item: T) => SearchField[]) {
  const entries = items.map((item) => ({ item, fields: getFields(item) }))
  return (terms: SearchTerm[]) => {
    if (!terms.length) return items
    return entries
      .map(({ item, fields }) => ({ item, score: searchScore(fields, terms) }))
      .filter(({ score }) => Number.isFinite(score))
      .sort((a, b) => a.score - b.score)
      .map(({ item }) => item)
  }
}
