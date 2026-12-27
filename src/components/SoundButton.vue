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
    class="sound"
    :title="label"
    :aria-label="label"
    :aria-pressed="on"
    @click="$emit('toggle')"
  >
    <i
      v-for="(h, i) in [6, 14, 21, 11, 17, 7]"
      :key="i"
      :style="{ height: h + 'px', animationDelay: -i * 0.23 + 's' }"
    ></i>
  </button>
</template>
<style scoped>
.sound {
  height: 40px;
  width: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 2.7px;
  color: white;
  border-radius: 50%;
  transition: background 0.25s;
}
.sound:hover {
  background: rgb(255 255 255 / 10%);
}
.sound i {
  width: 1.8px;
  border-radius: 3px;
  background: currentColor;
}
.sound[aria-pressed='true'] i {
  color: #abe5ff;
  animation: sound 0.6s alternate infinite ease-in-out;
}
.sound i:nth-child(2n) {
  animation-duration: 0.43s;
}
@keyframes sound {
  from {
    transform: scaleY(0.25);
  }
  to {
    transform: scaleY(1.28);
  }
}
</style>
