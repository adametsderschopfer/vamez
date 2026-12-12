<script setup lang="ts">
import DirectoryHeader from '@/components/DirectoryHeader.vue'
import DirectoryNoMatches from '@/components/DirectoryNoMatches.vue'
import BookShelf from './BookShelf.vue'
import BookDialog from './BookDialog.vue'

const { t } = useI18n()
const { data: genres, error } = await useAsyncData('book-library', () =>
  queryCollection('bookGenres').order('order', 'ASC').all()
)
if (error.value) throw createError(error.value)

const { query, shelves } = useBookLibrary(genres)
const header = useTemplateRef('header')
const reader = useTemplateRef('reader')
</script>

<template>
  <section class="library site-container" aria-labelledby="books-title">
    <DirectoryHeader ref="header" v-model="query" section="books" />
    <BookShelf
      v-for="shelf in shelves"
      :key="shelf.id"
      :name="shelf.name"
      :books="shelf.books"
      @open="(book, origin) => reader?.open(book, origin)"
    />
    <DirectoryNoMatches
      v-if="!shelves.length && query"
      :message="t('books.noMatches')"
      @reset="header?.resetSearch()"
    />
    <p v-else-if="!shelves.length">{{ t('books.noMatches') }}</p>
    <BookDialog ref="reader" />
  </section>
</template>

<style scoped>
.library {
  display: grid;
  gap: var(--directory-spacing);
  padding-bottom: var(--section-gap);
}
</style>
