<script setup lang="ts">
import { onMounted, onBeforeUnmount, useTemplateRef } from 'vue'
import { X } from '@lucide/vue'
import { gsap } from 'gsap'
import { reduced } from '../content'
import { closePanel } from '../router'
import { useSite } from '../store'
defineProps<{ title: string; wide?: boolean }>()
const site = useSite()
const dialog = useTemplateRef('dialog')
onMounted(() => {
  const el = dialog.value!
  el.showModal()
  if (!reduced.matches)
    gsap.from(el, {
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
    :class="{ widePanel: wide }"
    :aria-label="title"
    @cancel.prevent="closePanel"
    @click.self="backdrop"
  >
    <div class="titlebar">
      <h2 class="text-xl font-semibold tracking-tight">{{ title }}</h2>
      <button class="round" :aria-label="site.en ? 'Close' : '关闭'" @click="closePanel">
        <X />
      </button>
    </div>
    <div class="content"><slot /></div>
  </dialog>
</template>
<style scoped>
dialog {
  margin: auto;
  width: min(92vw, 730px);
  max-width: none;
  max-height: 88dvh;
  color: var(--white);
  border-radius: 24px;
  background: var(--panel);
  padding: 0;
  border: 1px solid var(--line);
  box-shadow: 0 30px 140px #0007;
  --space: clamp(18px, 3vw, 34px);
  overscroll-behavior: contain;
}
dialog::backdrop {
  background: #030911ad;
  backdrop-filter: blur(12px);
}
.widePanel {
  width: min(92vw, 940px);
}
.titlebar {
  position: sticky;
  top: 0;
  z-index: 3;
  background: var(--panel);
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  padding: 18px var(--space);
}
.titlebar .round {
  width: 36px;
  height: 36px;
  border-color: var(--line);
}
.content {
  padding: 0 var(--space) var(--space);
}
</style>
