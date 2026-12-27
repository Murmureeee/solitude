<script setup lang="ts">
import { watch, useTemplateRef } from 'vue'
import { X, Timer, Mountain } from '@lucide/vue'
import { storeToRefs } from 'pinia'
import { useSite } from '../store'
import { closePanel, showPanel } from '../router'
import { scenes } from '../content'
import { useMeteor } from '../composables/useMeteor'
import Landscape from './Landscape.vue'
import SceneNav from './SceneNav.vue'
import SoundButton from './SoundButton.vue'
import FocusTimer from './FocusTimer.vue'
const { active, focus } = defineProps<{ active: boolean; focus: boolean }>()
const emit = defineEmits<{ complete: [] }>()
const shoot = useMeteor()
const site = useSite()
const { en, scene, sound, timer } = storeToRefs(site)
const dialog = useTemplateRef('dialog')
watch(
  [() => active, dialog],
  () => {
    if (active) dialog.value?.showModal()
    else dialog.value?.close()
  },
  { flush: 'post' },
)
</script>
<template>
  <dialog
    ref="dialog"
    :aria-label="en ? 'Immersive mode' : '沉浸模式'"
    @cancel.prevent="closePanel"
  >
    <Landscape v-if="active" :scene />
    <div class="frame" @click="shoot" :class="{ dim: focus }">
      <div class="tools">
        <button class="pill" @click="showPanel(focus ? 'scenery' : 'focus')">
          <Mountain v-if="focus" /><Timer v-else />
          {{ focus ? (en ? 'Landscape' : '只看风景') : timer || (en ? 'Focus timer' : '专注计时') }}
        </button>
        <div class="flex items-center gap-4">
          <SoundButton :en :on="sound" @toggle="site.toggleAudio" />
          <button class="round" :aria-label="en ? 'Close' : '关闭'" @click="closePanel">
            <X />
          </button>
        </div>
      </div>
      <div class="middle">
        <FocusTimer :en :visible="focus" @complete="emit('complete')" @tick="timer = $event" />
      </div>
      <div class="tools">
        <span>{{ en ? scenes[scene].en : scenes[scene].zh }}</span>
        <SceneNav :en :scene @step="site.step" />
      </div>
    </div>
  </dialog>
</template>
<style scoped>
dialog {
  position: fixed;
  inset: 0;
  padding: 0;
  margin: 0;
  width: 100%;
  height: 100dvh;
  max-height: none;
  max-width: none;
  background: var(--ink);
  color: white;
}
dialog[open] {
  animation: appear 0.45s var(--ease);
}
.frame {
  position: relative;
  overflow: hidden;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(18px, 5vmin, 56px);
  background: linear-gradient(#0109114d, transparent 26%, transparent 70%, #030d1d99);
  transition: background-color 0.6s;
}
.dim {
  background-color: #030b1f59;
}
.tools {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  letter-spacing: 0.08em;
}
.tools .pill {
  min-height: 42px;
  font-size: 14px;
  padding: 0 18px;
}
@keyframes appear {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@media (max-width: 420px) {
  .tools {
    font-size: 12px;
    letter-spacing: 0;
  }
}
@media (max-height: 440px) {
  .frame {
    padding-block: 9px;
  }
}
</style>
