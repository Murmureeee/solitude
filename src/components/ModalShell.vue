<script setup lang="ts">
import { X } from '@lucide/vue'
import { gsap } from 'gsap'
import { onMounted, onBeforeUnmount, useTemplateRef } from 'vue'

import { reduced } from '../content'
import { closePanel } from '../router'
import { useSite } from '../store'
defineProps<{ title: string; wide?: boolean }>()
const site = useSite()
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
onMounted(() => {
  const element = dialog.value!
  element.showModal()
  if (!reduced.matches)
    gsap.from(element, {
      y: 30,
      scale: 0.975,
      opacity: 0,
      duration: 0.44,
      ease: 'power3.out',
      clearProps: 'all',
    })
})
onBeforeUnmount(() => {
  if (!dialog.value) return
  gsap.killTweensOf(dialog.value)
  dialog.value.close()
})
function backdrop(event: MouseEvent) {
  const el = event.currentTarget as HTMLDialogElement
  const r = el.getBoundingClientRect()
  if (
    event.target === el &&
    (event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom)
  )
    closePanel()
}
</script>
<template>
  <dialog
    ref="dialog"
    :class="[
      'modal-shell m-auto max-h-[88dvh] max-w-none overscroll-contain rounded-3xl border border-hairline bg-panel p-0 text-white shadow-[0_30px_140px_rgb(0_0_0_/_47%)] [--space:clamp(18px,3vw,34px)]',
      wide ? 'w-[min(92vw,940px)]' : 'w-[min(92vw,730px)]',
    ]"
    :aria-label="title"
    @cancel.prevent="closePanel"
    @click.self="backdrop"
  >
    <div
      class="sticky top-0 z-[3] flex items-center justify-between gap-3 bg-panel px-[var(--space)] py-[18px]"
    >
      <h2 class="text-xl font-semibold tracking-tight">{{ title }}</h2>
      <button
        class="grid h-9 w-9 place-items-center rounded-full border border-hairline text-white transition-colors hover:bg-white/10"
        :aria-label="site.en ? 'Close' : '关闭'"
        @click="closePanel"
      >
        <X class="h-5 w-5" />
      </button>
    </div>
    <div class="px-[var(--space)] pb-[var(--space)]"><slot /></div>
  </dialog>
</template>
