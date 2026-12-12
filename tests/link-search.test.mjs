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

test('finds Latin names by Cyrillic spelling, pronunciation and typos', () => {
  for (const query of ['премотио', 'примотио', 'премотион', 'ПРЕМОУШЕН', 'премоушн', 'примоушен']) {
    assert.ok(Number.isFinite(score(query, 'Premotio')), query)
  }
  assert.ok(Number.isFinite(score('моббин', 'Mobbin')))
  assert.ok(Number.isFinite(score('моушен', 'MotionSites')))
  assert.ok(Number.isFinite(score('ноушн', 'Notion')))
  assert.ok(Number.isFinite(score('стримлайн', 'Streamline')))
  assert.ok(Number.isFinite(score('премоушен сайты', 'Premotio', 'Красивые сайты')))
})

test('keeps matches while typing the Russian pronunciation', () => {
  const query = 'премоушен'
  for (let length = 3; length <= query.length; length++) {
    const prefix = query.slice(0, length)
    assert.ok(Number.isFinite(score(prefix, 'Premotio')), prefix)
  }
})

test('prefers literal matches and avoids loose short transliterations', () => {
  assert.ok(score('моббин', 'Моббин') < score('моббин', 'Mobbin'))
  assert.ok(score('премотио', 'Premotio') < score('примотио', 'Premotio'))
  assert.equal(score('пр', 'Premotio'), Infinity)
  assert.equal(score('примотио', 'MotionSites'), Infinity)
  assert.equal(score('ьъьъ', 'Premotio'), Infinity)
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
