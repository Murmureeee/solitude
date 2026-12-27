<script setup lang="ts">
import { ArrowUp } from '@lucide/vue'
import { useEventListener } from '@vueuse/core'
import { AnimatePresence, LazyMotion, domAnimation, m } from 'motion-v'
import { shallowRef } from 'vue'

import { reduced } from '../content'

const { en } = defineProps<{ en: boolean }>()
const visible = shallowRef(false)
const motionDuration = shallowRef(reduced.matches ? 0 : 0.2)
function update() {
  visible.value = window.scrollY > innerHeight * 0.55
}
function backToTop() {
  window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' })
}
useEventListener(window, 'scroll', update, { passive: true })
useEventListener(window, 'resize', update)
useEventListener(reduced, 'change', () => {
  motionDuration.value = reduced.matches ? 0 : 0.2
})
update()
</script>

<template>
  <LazyMotion :features="domAnimation">
    <AnimatePresence>
      <m.button
        v-if="visible"
        class="fixed right-[clamp(18px,3vw,42px)] bottom-[clamp(18px,3vw,36px)] z-[8] grid h-11 w-11 place-items-center rounded-full border border-[rgb(184_216_255_/_32%)] bg-[rgb(8_20_38_/_78%)] text-white shadow-[0_12px_30px_rgb(0_0_0_/_28%)] backdrop-blur-[14px] transition-colors hover:border-ice hover:bg-[rgb(29_55_86_/_88%)] max-[520px]:right-4 max-[520px]:bottom-4 max-[520px]:h-10 max-[520px]:w-10"
        type="button"
        :aria-label="en ? 'Back to top' : '回到顶部'"
        :title="en ? 'Back to top' : '回到顶部'"
        :initial="{ opacity: 0, y: 8, scale: 0.94 }"
        :animate="{ opacity: 1, y: 0, scale: 1 }"
        :exit="{ opacity: 0, y: 8, scale: 0.94 }"
        :whileHover="{ y: -2 }"
        :whilePress="{ scale: 0.95 }"
        :transition="{ duration: motionDuration, ease: 'easeOut' }"
        @click="backToTop"
      >
        <ArrowUp class="h-[17px] w-[17px]" aria-hidden="true" />
      </m.button>
    </AnimatePresence>
  </LazyMotion>
</template>
