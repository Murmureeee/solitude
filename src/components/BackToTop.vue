<script setup lang="ts">
import { shallowRef } from 'vue'
import { useEventListener } from '@vueuse/core'
import { ArrowUp } from '@lucide/vue'
import { reduced } from '../content'

const { en } = defineProps<{ en: boolean }>()
const visible = shallowRef(false)
function update() {
  visible.value = window.scrollY > innerHeight * 0.55
}
function backToTop() {
  window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' })
}
useEventListener(window, 'scroll', update, { passive: true })
useEventListener(window, 'resize', update)
update()
</script>

<template>
  <Transition name="back-top">
    <button
      v-if="visible"
      class="back-top"
      type="button"
      :aria-label="en ? 'Back to top' : '回到顶部'"
      :title="en ? 'Back to top' : '回到顶部'"
      @click="backToTop"
    >
      <ArrowUp aria-hidden="true" />
    </button>
  </Transition>
</template>

<style scoped>
.back-top {
  position: fixed;
  right: clamp(18px, 3vw, 42px);
  bottom: clamp(18px, 3vw, 36px);
  z-index: 8;
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border: 1px solid rgb(184 216 255 / 32%);
  border-radius: 50%;
  color: var(--white);
  background: rgb(8 20 38 / 78%);
  box-shadow: 0 12px 30px rgb(0 0 0 / 28%);
  backdrop-filter: blur(14px);
  transition:
    background 0.2s,
    border-color 0.2s,
    transform 0.2s;
}
.back-top:hover {
  border-color: var(--blue);
  background: rgb(29 55 86 / 88%);
  transform: translateY(-2px);
}
.back-top svg {
  width: 17px;
  height: 17px;
}
.back-top-enter-active,
.back-top-leave-active {
  transition:
    opacity 0.2s,
    transform 0.2s;
}
.back-top-enter-from,
.back-top-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
@media (max-width: 520px) {
  .back-top {
    right: 16px;
    bottom: 16px;
    width: 40px;
    height: 40px;
  }
}
</style>
