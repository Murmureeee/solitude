<script setup lang="ts">
import { computed } from 'vue'
const { on, en } = defineProps<{ on: boolean; en: boolean }>()
defineEmits<{ toggle: [] }>()
const label = computed(() =>
  en ? (on ? 'Mute ambient sound' : 'Play ambient sound') : on ? '关闭环境声' : '播放环境声',
)
</script>
<template>
  <button
    class="btn btn-ghost btn-circle h-10 min-h-10 w-10 gap-[2.7px] p-0 text-white transition-colors hover:bg-white/10"
    :title="label"
    :aria-label="label"
    :aria-pressed="on"
    @click="$emit('toggle')"
  >
    <i
      v-for="(h, i) in [6, 14, 21, 11, 17, 7]"
      :key="i"
      :class="[
        'w-[1.8px] rounded-[3px] bg-current',
        on && 'animate-[sound_0.6s_alternate_infinite_ease-in-out] text-ice',
        on && i % 2 === 1 && 'animate-[sound_0.43s_alternate_infinite_ease-in-out]',
      ]"
      :style="{ height: h + 'px', animationDelay: -i * 0.23 + 's' }"
    ></i>
  </button>
</template>
