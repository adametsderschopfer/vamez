import type { Collections } from '@nuxt/content'
import { indexField, linkSearchScore, linkSearchTerms } from '@/utils/linkSearch'

export type LinkGroup = Pick<Collections['linkGroups'], 'key' | 'name' | 'links'>

export function useLinkDirectory(groups: Ref<LinkGroup[] | undefined>) {
  const query = ref('')
  const selectedKeys = ref<string[]>([])
  const selectedGroups = computed(() =>
    selectedKeys.value.flatMap((key) => groups.value?.find((group) => group.key === key) ?? [])
  )
  const terms = computed(() => linkSearchTerms(query.value))
  const index = computed(
    () =>
      new Map(
        (groups.value ?? []).map((group) => {
          const groupField = indexField(group.name, 2)
          const entries = group.links.map((link) => {
            const metadata = [
              ...(link.aliases ?? []),
              ...(link.tags ?? []),
              ...(link.description ? [link.description] : [])
            ]
            const fields = [
              ...[link.name, link.url]
                .filter((value): value is string => !!value)
                .map((value) => indexField(value, 0)),
              ...[...new Set(metadata)].map((value) => indexField(value, 1)),
              groupField
            ]
            return { link, fields }
          })
          return [group.key, entries] as const
        })
      )
  )
  const visibleGroups = computed(() => {
    const selected = selectedKeys.value.length ? selectedGroups.value : (groups.value ?? [])
    if (!terms.value.length) return selected

    return selected.flatMap((group) => {
      const links = (index.value.get(group.key) ?? [])
        .map(({ link, fields }) => ({ link, score: linkSearchScore(fields, terms.value) }))
        .filter((entry) => Number.isFinite(entry.score))
        .sort((a, b) => a.score - b.score)
        .map((entry) => entry.link)
      return links.length ? [{ ...group, links }] : []
    })
  })

  function reset() {
    query.value = ''
    selectedKeys.value = []
  }

  return { query, selectedKeys, selectedGroups, visibleGroups, reset }
}
