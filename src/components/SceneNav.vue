<script setup lang="ts">
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import { scenes } from '../content'
defineProps<{ scene: number; en: boolean }>()
defineEmits<{ step: [delta: number] }>()
</script>
<template>
  <div
    class="flex items-center gap-3 max-[600px]:gap-2.25"
    role="group"
    :aria-label="en ? 'Scenes' : '风景切换'"
  >
    <div
      class="mr-3 flex items-center gap-3 text-sm font-medium tracking-[0.07em] tabular-nums text-white max-[600px]:mr-1 max-[600px]:gap-2.25 max-[600px]:text-xs"
      aria-live="polite"
    >
      <span class="sr-only">{{ en ? scenes[scene].en : scenes[scene].zh }}</span>
      0{{ scene + 1
      }}<span class="h-0.5 w-21.5 bg-white/25 max-[600px]:w-10.75"
        ><i
          class="block h-full w-1/3 bg-white transition-transform duration-550 ease-(--ease)"
          :style="{ transform: 'translateX(' + 100 * scene + '%)' }"
        ></i></span
      ><span class="text-mist">0{{ scenes.length }}</span>
    </div>
    <button
      class="round max-[600px]:h-9.75 max-[600px]:w-9.75"
      :aria-label="en ? 'Previous scene' : '上一幅风景'"
      @click="$emit('step', -1)"
    >
      <ArrowLeft />
    </button>
    <button
      class="round max-[600px]:h-9.75 max-[600px]:w-9.75"
      :aria-label="en ? 'Next scene' : '下一幅风景'"
      @click="$emit('step', 1)"
    >
      <ArrowRight />
    </button>
  </div>
</template>
