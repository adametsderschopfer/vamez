import type { Collections } from '@nuxt/content'
import { createSearchIndex, indexField, searchTerms } from '@/utils/search'

type Genre = Collections['bookGenres']
function prepareBook(book: Genre['books'][number]) {
  const pages = (book.pages ?? []).filter(
    (page) => page.note?.trim() || page.links?.length || page.materials?.length
  )
  return { ...book, pages }
}

export type Book = ReturnType<typeof prepareBook>

export function useBookLibrary(genres: Ref<Genre[] | undefined>) {
  const query = shallowRef('')
  const index = computed(() =>
    (genres.value ?? []).map(({ id, name, books }) => {
      const genre = indexField(name, 1)
      const search = createSearchIndex(books.map(prepareBook), (book) => [
        indexField(book.title, 0),
        indexField(book.author, 0),
        genre
      ])
      return { id, name, search }
    })
  )
  const shelves = computed(() => {
    const terms = searchTerms(query.value)
    return index.value.flatMap(({ id, name, search }) => {
      const books = search(terms)
      return books.length ? [{ id, name, books }] : []
    })
  })
  return { query, shelves }
}
