import type { Collections } from '@nuxt/content'
import { createSearchIndex, indexField, searchTerms } from '@/utils/search'

export type LinkGroup = Pick<Collections['linkGroups'], 'key' | 'name' | 'links'>

export function useLinkDirectory(groups: Ref<LinkGroup[] | undefined>) {
  const query = ref('')
  const selectedKeys = ref<string[]>([])
  const selectedGroups = computed(() =>
    selectedKeys.value.flatMap((key) => groups.value?.find((group) => group.key === key) ?? [])
  )
  const terms = computed(() => searchTerms(query.value))
  const index = computed(
    () =>
      new Map(
        (groups.value ?? []).map((group) => {
          const groupField = indexField(group.name, 2)
          const search = createSearchIndex(group.links, (link) => {
            const metadata = [
              ...(link.aliases ?? []),
              ...(link.tags ?? []),
              ...(link.description ? [link.description] : [])
            ]
            return [
              ...[link.name, link.url]
                .filter((value): value is string => !!value)
                .map((value) => indexField(value, 0)),
              ...[...new Set(metadata)].map((value) => indexField(value, 1)),
              groupField
            ]
          })
          return [group.key, search] as const
        })
      )
  )
  const visibleGroups = computed(() => {
    const selected = selectedKeys.value.length ? selectedGroups.value : (groups.value ?? [])
    if (!terms.value.length) return selected

    return selected.flatMap((group) => {
      const links = index.value.get(group.key)?.(terms.value) ?? []
      return links.length ? [{ ...group, links }] : []
    })
  })

  return { query, selectedKeys, selectedGroups, visibleGroups }
}
