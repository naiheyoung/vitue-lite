<template>
  <div
    :style="prose ? { border: 'unset', width: '100%' } : {}"
    class="w-fit min-w-80 max-sm:min-w-0 relative"
    :class="{
      'bg-#ffffff dark:bg-[var(--shiki-dark-bg-0)] rounded-[var(--prose-pre-radius)]': prose
    }"
    b="~ dashed">
    <div class="p2" b="b [var(--colors-d)]/30" flex="~ gap-x-2 items-center">
      <div
        :class="`i-vscode-icons:file-type-${pm === 'pnpm' && !isDark ? 'light-pnpm' : pm}`"></div>
      <div flex="~ gap-x-4">
        <div
          :style="pm === manager ? { '--selected-pk-name': `selected-pk-${id}` } : {}"
          class="relative cursor-pointer hover:text-[var(--theme-foreground)] duration-250 select-none font-mono text-[var(--colors-d)]"
          :class="{
            'selected text-[var(--theme-foreground)] after:content-[\'\'] after:absolute after:w-65% after:h1px after:bg-current after:top-3px after:left-1/2 after:-translate-x-1/2 after:rounded-full':
              pm === manager
          }"
          :key="manager"
          v-for="manager in packageManagers"
          v-text="manager"
          @click="switchPm(manager)"></div>
      </div>
    </div>
    <div class="text-left p2">
      <code class="n" @click="copy()">
        <span
          :style="{ viewTransitionName: `pk-${id}`, viewTransitionClass: 'pk' }"
          class="text-#59873A dark:text-#80A665"
          v-if="!exec || (exec && !['npm', 'bun'].includes(pm))"
          v-text="pm"></span>
        <span
          :style="
            !['pnpm', 'yarn'].includes(pm)
              ? { viewTransitionName: `actuator-${id}`, viewTransitionClass: 'actuator' }
              : {}
          "
          class="text-#B07D48 dark:text-#BD976A"
          v-if="exec"
          v-text="actuator"></span>
        <span
          class="text-#B07D48 dark:text-#BD976A"
          v-if="!exec"
          v-text="pm === 'npm' ? ' install ' : ' add '"></span>
        <span class="text-#B07D48 dark:text-#BD976A" v-if="d && !exec" v-text="'-D '"></span>
        <span class="text-#B56959 dark:text-#C98A7D" v-text="pk"></span>
        <span
          class="text-#393A34 dark:text-#DBD7CAEE"
          v-if="exec && params"
          v-text="` ${params}`"></span>
      </code>
    </div>
    <span
      class="absolute h-2.5 w-2.5 -top-px -left-px"
      b="t-2 l-2 [var(--theme-foreground)]"
      v-if="!prose"></span>
    <span
      class="absolute h-2.5 w-2.5 -top-px -right-px"
      b="t-2 r-2 [var(--theme-foreground)]"
      v-if="!prose"></span>
    <span
      class="absolute h-2.5 w-2.5 -bottom-px -right-px"
      b="b-2 r-2 [var(--theme-foreground)]"
      v-if="!prose"></span>
    <span
      class="absolute h-2.5 w-2.5 -bottom-px -left-px"
      b="b-2 l-2 [var(--theme-foreground)]"
      v-if="!prose"></span>
  </div>
</template>

<script setup lang="ts">
// @ts-ignore missing types
import confetti from 'canvas-confetti'
import { usePackageManager } from '~/stores/packageManager'

const {
  d,
  package: pk,
  exec,
  params
} = defineProps<{
  d?: boolean
  package: string
  exec?: boolean
  params?: string
  prose?: boolean
}>()

const id = useId()
const packageManagers = ['npm', 'pnpm', 'yarn', 'bun'] as const
const packageManager = usePackageManager()
const { pm, actuator } = storeToRefs(packageManager)
const command = computed(() =>
  !exec
    ? `${pm.value} ${pm.value === 'npm' ? 'install' : 'add'} ${d ? '-D ' : ''}${pk}`
    : `${['pnpm', 'yarn'].includes(pm.value) ? pm.value : ''}${actuator.value}${pk} ${params}`
)

const { copy, copied } = useClipboard({ source: command })

watch(copied, v => {
  if (v) {
    confetti({
      particleCount: 100,
      angle: 45,
      spread: 90,
      ticks: 90,
      origin: { x: 0, y: 0.9 }
    })
    confetti({
      particleCount: 100,
      angle: 135,
      spread: 90,
      ticks: 90,
      origin: { x: 1, y: 0.9 }
    })
  }
})

const switchPm = (pk: string) => {
  if (!document.startViewTransition) {
    pm.value = pk
    return
  }
  document.startViewTransition(() => {
    pm.value = pk
  })
}
</script>

<style scoped>
.selected::after {
  view-transition-name: var(--selected-pk-name);
}

.prose .selected::after {
  height: 2px;
}
</style>
