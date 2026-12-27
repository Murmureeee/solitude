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
    class="immersive-dialog fixed inset-0 m-0 h-dvh w-full max-h-none max-w-none border-0 bg-midnight p-0 text-white"
    :aria-label="en ? 'Immersive mode' : '沉浸模式'"
    @cancel.prevent="closePanel"
  >
    <Landscape v-if="active" :scene />
    <div
      class="relative flex h-full flex-col justify-between overflow-hidden bg-[linear-gradient(#0109114d,transparent_26%,transparent_70%,#030d1d99)] p-[clamp(18px,5vmin,56px)] transition-colors duration-600 max-[420px]:text-xs max-[420px]:tracking-normal max-h-[440px]:[padding-block:9px]"
      :class="focus && 'bg-[#030b1f59]'"
      @click="shoot"
    >
      <div class="flex items-center justify-between text-sm tracking-[0.08em]">
        <button
          class="pill min-h-10.5 px-4.5 text-sm"
          @click="showPanel(focus ? 'scenery' : 'focus')"
        >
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
      <div>
        <FocusTimer :en :visible="focus" @complete="emit('complete')" @tick="timer = $event" />
      </div>
      <div class="flex items-center justify-between text-sm tracking-[0.08em]">
        <span>{{ en ? scenes[scene].en : scenes[scene].zh }}</span>
        <SceneNav :en :scene @step="site.step" />
      </div>
    </div>
  </dialog>
</template>
