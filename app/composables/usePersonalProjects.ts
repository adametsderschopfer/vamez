export function usePersonalProjects({ featuredOnly = false } = {}) {
  const key = featuredOnly ? 'featured-personal-projects' : 'personal-projects'
  return useAsyncData(key, () => {
    const projects = queryCollection('projects')
      .where('company', '=', 'personal')
      .order('order', 'ASC')
      .select(
        'key',
        'company',
        'title',
        'summary',
        'description',
        'preview',
        'logo',
        'label',
        'url',
        'isPlaceholder',
        'stack'
      )

    if (featuredOnly) projects.where('featured', '=', true).limit(4)
    return projects.all()
  })
}
