import assert from 'node:assert/strict'
import test from 'node:test'
import { indexField, linkSearchScore, linkSearchTerms } from '../app/utils/linkSearch.ts'

function score(query, ...fields) {
  return linkSearchScore(
    fields.map((text) => indexField(text, 0)),
    linkSearchTerms(query)
  )
}

test('matches both keyboard layouts and transliteration, including spaced letters', () => {
  for (const query of ['црфе', 'crfe', 'c r f e', 'whta']) {
    assert.ok(Number.isFinite(score(query, 'What')))
  }
  for (const query of ['itltdh', 'shedevr', 'ШЕДЕВР']) {
    assert.ok(Number.isFinite(score(query, 'шедевр')))
  }
  assert.ok(Number.isFinite(score('фмшфыфдуы', 'Aviasales')))
})

test('combines terms across fields and ignores punctuation in names and URLs', () => {
  const url = 'https://www.b2b.aviasales.ru/'
  assert.ok(Number.isFinite(score('шедевр B2B-AviasalesRU', url, 'шедевр')))
  assert.ok(Number.isFinite(score('https://b2b.aviasales.ru', url)))
  assert.equal(score('шедевр missing', url, 'шедевр'), Infinity)
  assert.deepEqual(linkSearchTerms(' . / — '), [])
})

test('ranks literal matches first and limits fuzzy matches for short queries', () => {
  const exact = score('mobbin', 'Mobbin')
  for (const typo of ['mobin', 'mobbinn', 'mobbni', 'mobben']) {
    const fuzzy = score(typo, 'Mobbin')
    assert.ok(Number.isFinite(fuzzy) && fuzzy > exact)
  }
  assert.ok(Number.isFinite(score('landngfolo', 'Landingfolio')))
  assert.equal(score('rx', 'React'), Infinity)
  assert.equal(score('zzqxwv', 'Landingfolio'), Infinity)
})
