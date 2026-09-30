export const usePackageManager = defineStore('packageManager', () => {
  const pm = useStorage('package-manager', 'pnpm')
  const actuator = computed(() => {
    switch (pm.value) {
      case 'npm':
        return 'npx '
      case 'pnpm':
      case 'yarn':
        return ' dlx '
      case 'bun':
        return 'bunx '

      default:
        return ' dlx '
    }
  })

  return { pm, actuator }
})
