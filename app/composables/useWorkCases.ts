export function useWorkCases() {
  return useAsyncData('work-cases', async () => {
    const [companies, projects] = await Promise.all([
      queryCollection('companies')
        .order('order', 'ASC')
        .select(
          'key',
          'name',
          'logo',
          'logoDark',
          'logoKind',
          'logoMonochrome',
          'role',
          'period',
          'developmentMode'
        )
        .all(),
      queryCollection('projects')
        .where('company', 'NOT IN', [
          'elm-tech',
          'codepoint',
          'omp',
          'geptop',
          'itspecial',
          'mozen',
          'personal'
        ])
        .order('order', 'ASC')
        .select(
          'key',
          'company',
          'title',
          'description',
          'preview',
          'logo',
          'label',
          'url',
          'isPlaceholder',
          'stack'
        )
        .all()
    ])
    return companies.map((company) => ({
      ...company,
      projects: projects.filter((project) => project.company === company.key)
    }))
  })
}
