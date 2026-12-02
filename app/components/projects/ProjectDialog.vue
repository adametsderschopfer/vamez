<script setup lang="ts">
import { ArrowUpRight, X } from 'lucide-vue-next'
import type { WorkCase, WorkProject } from '@/types/workCases'
import HomeProjectPreview from '@/components/home/HomeProjectPreview.vue'
import ProjectScreenshots from '@/components/projects/ProjectScreenshots.vue'

defineProps<{ project: WorkProject; company?: WorkCase }>()
const emit = defineEmits<{ close: [] }>()
const { t, locale } = useI18n()
const language = computed(() => (locale.value === 'en' ? 'en' : 'ru'))
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const closing = shallowRef(false)
let previousOverflow = ''
let returnFocus: HTMLElement | null = null
let animation: Animation | undefined

function slide(closing: boolean) {
  const frames = [
    { transform: 'translateY(2rem)', opacity: 0 },
    { transform: 'translateY(0)', opacity: 1 }
  ]
  animation = dialog.value?.animate(closing ? frames.reverse() : frames, {
    duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    fill: 'both'
  })
  return animation?.finished.catch(() => {})
}
async function close() {
  if (closing.value) return
  closing.value = true
  await slide(true)
  dialog.value?.close()
  emit('close')
}
function backdrop(event: MouseEvent) {
  if (!dialog.value || event.target !== dialog.value) return
  const rect = dialog.value.getBoundingClientRect()
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    void close()
}
onMounted(() => {
  returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  dialog.value?.showModal()
  void slide(false)
})
onBeforeUnmount(() => {
  animation?.cancel()
  dialog.value?.close()
  document.body.style.overflow = previousOverflow
  returnFocus?.focus({ preventScroll: true })
})
</script>

<template>
  <dialog
    ref="dialog"
    class="project-dialog"
    aria-labelledby="project-dialog-title"
    @cancel.prevent="close"
    @click="backdrop"
  >
    <div class="project-dialog__toolbar">
      <span>{{ company?.name ?? t('home.personalProjects.title') }}</span>
      <button
        class="project-dialog__close"
        type="button"
        :aria-label="t('portfolio.close')"
        autofocus
        @click="close"
      >
        <X :size="18" :stroke-width="1.75" aria-hidden="true" />
      </button>
    </div>
    <ProjectScreenshots
      v-if="project.preview && project.screenshots?.length"
      :screenshots="[project.preview, ...project.screenshots]"
      :framed="project.company === 'legacy-agency'"
    />
    <HomeProjectPreview
      v-else-if="project.preview"
      :preview="project.preview"
      :framed="project.company === 'legacy-agency'"
    />
    <div class="project-dialog__content">
      <h2 id="project-dialog-title" class="project-dialog__title">{{ project.title[language] }}</h2>
      <p class="project-dialog__text">{{ project.description[language] }}</p>
      <dl v-if="company && (company.role || company.period)" class="project-dialog__facts">
        <div v-if="company.role">
          <dt>{{ t('portfolio.role') }}</dt>
          <dd>{{ company.role[language] }}</dd>
        </div>
        <div v-if="company.period">
          <dt>{{ company.name }}</dt>
          <dd>{{ company.period[language] }}</dd>
        </div>
      </dl>
      <div v-if="project.sections?.length || project.contribution" class="project-dialog__details">
        <h3 v-if="!company">{{ t('home.personalProjects.developmentDetails') }}</h3>
        <section
          v-for="section in project.sections"
          :key="section.title.ru"
          class="project-dialog__section"
        >
          <component :is="company ? 'h3' : 'h4'">{{ section.title[language] }}</component>
          <p class="project-dialog__text">{{ section.description[language] }}</p>
        </section>
        <section v-if="project.contribution" class="project-dialog__section">
          <component :is="company ? 'h3' : 'h4'">{{ t('home.cases.contribution') }}</component>
          <p class="project-dialog__text">{{ project.contribution[language] }}</p>
        </section>
      </div>
      <ul
        v-if="project.stack?.length"
        class="project-dialog__stack"
        :aria-label="t('home.cases.technologies')"
      >
        <li v-for="technology in project.stack" :key="technology">{{ technology }}</li>
      </ul>
      <div v-if="project.repositoryUrl || (company && project.url)" class="project-dialog__links">
        <a
          v-if="project.repositoryUrl"
          class="project-dialog__link"
          :href="project.repositoryUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ t('home.personalProjects.sourceCode') }}
          <ArrowUpRight :size="20" aria-hidden="true" />
        </a>
        <a
          v-if="company && project.url"
          class="project-dialog__link"
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          >{{ t('home.personalProjects.visitWebsite') }} <ArrowUpRight :size="20"
        /></a>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.project-dialog {
  --dialog-padding: clamp(1.25rem, 4vw, 3rem);

  position: fixed;
  inset: 0;
  width: min(53rem, calc(100% - 2rem));
  max-width: 100%;
  max-height: 92dvh;
  padding: 0;
  margin: auto;
  overscroll-behavior: contain;
  color: var(--ink);
  scrollbar-width: thin;
  background: var(--surface);
  border: 0;
  border-radius: var(--card-radius);
  box-shadow: 0 2rem 6rem rgb(12 25 52 / 25%);
}

.project-dialog::backdrop {
  background: rgb(12 25 52 / 55%);
  backdrop-filter: blur(6px);
}

.project-dialog__toolbar {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem 0.75rem var(--dialog-padding);
  font-weight: 600;
  color: var(--muted);
  background: var(--surface);
}

.project-dialog__close {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  color: var(--muted);
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 50%;
  isolation: isolate;
  transition: color var(--motion-fast) ease;
}

.project-dialog__close::before {
  position: absolute;
  inset: 0.25rem;
  z-index: -1;
  content: '';
  background: color-mix(in srgb, var(--surface-soft) 55%, transparent);
  border: 1px solid var(--line);
  border-radius: 50%;
  transition: background-color var(--motion-fast) ease;
}

@media (hover: hover) and (pointer: fine) {
  .project-dialog__close:hover {
    color: var(--ink);
  }

  .project-dialog__close:hover::before {
    background: var(--surface-soft);
  }
}

.project-dialog :deep(.project-preview) {
  height: clamp(15rem, 35vw, 27rem);
  border: 0;
}

.project-dialog__content {
  padding: var(--dialog-padding);
}

.project-dialog__title {
  margin: 0 0 1rem;
  font-size: clamp(2rem, 4vw, 3.5rem);
  line-height: 1.1;
  letter-spacing: -0.05em;
}

.project-dialog__text {
  margin: 0;
  line-height: 1.75;
  color: var(--muted);
}

.project-dialog__facts {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem 3rem;
  padding: 1.25rem 1.5rem;
  margin: 2rem 0;
  background: var(--surface-soft);
  border-radius: 1.25rem;
}

.project-dialog__facts dt {
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  color: var(--muted);
}

.project-dialog__facts dd {
  margin: 0;
}

.project-dialog__section {
  margin-top: 2rem;
}

.project-dialog__details {
  margin-top: 2rem;
}

.project-dialog__section h3,
.project-dialog__section h4 {
  font-size: 1.125rem;
}

.project-dialog__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0;
  margin: 2rem 0;
  list-style: none;
}

.project-dialog__stack li {
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  color: var(--accent);
  background: var(--accent-soft);
  border-radius: 2rem;
}

.project-dialog__links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2rem;
}

.project-dialog__link {
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.65rem 1rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--on-accent);
  text-decoration: none;
  background: var(--accent);
  border-radius: 2rem;
}

.project-dialog__link:hover {
  text-decoration: underline;
}

@media (max-width: 600px) {
  .project-dialog {
    inset: auto 0 0;
    width: 100%;
    margin: 0;
    border-radius: 1.5rem 1.5rem 0 0;
  }
}
</style>
