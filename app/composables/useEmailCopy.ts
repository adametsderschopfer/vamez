export function useEmailCopy() {
  const email = 'adametsderschopfer@yandex.ru'
  const copyStatus = shallowRef<'copied' | 'failed' | null>(null)
  let copyStatusTimer: ReturnType<typeof setTimeout> | undefined

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      copyStatus.value = 'copied'
    } catch {
      copyStatus.value = 'failed'
    }
    clearTimeout(copyStatusTimer)
    copyStatusTimer = setTimeout(() => {
      copyStatus.value = null
    }, 2200)
  }

  onBeforeUnmount(() => clearTimeout(copyStatusTimer))

  return { email, copyStatus, copyEmail }
}
