<script setup lang="ts">
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import { scenes } from '../content'
defineProps<{ scene: number; en: boolean }>()
defineEmits<{ step: [delta: number] }>()
</script>
<template>
  <div class="scene-nav" role="group" :aria-label="en ? 'Scenes' : '风景切换'">
    <div class="count" aria-live="polite">
      <span class="sr">{{ en ? scenes[scene].en : scenes[scene].zh }}</span>
      0{{ scene + 1
      }}<span class="track"><i :style="{ transform: 'translateX(' + 100 * scene + '%)' }"></i></span
      ><span class="total">0{{ scenes.length }}</span>
    </div>
    <button
      class="round"
      :aria-label="en ? 'Previous scene' : '上一幅风景'"
      @click="$emit('step', -1)"
    >
      <ArrowLeft />
    </button>
    <button class="round" :aria-label="en ? 'Next scene' : '下一幅风景'" @click="$emit('step', 1)">
      <ArrowRight />
    </button>
  </div>
</template>
<style scoped>
.scene-nav,
.count {
  display: flex;
  align-items: center;
  gap: 12px;
}
.count {
  margin-right: 12px;
  letter-spacing: 0.07em;
  color: white;
  font-size: 14px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.track {
  width: 86px;
  height: 2px;
  background: #ffffff42;
}
.track i {
  display: block;
  width: 33.333%;
  height: 100%;
  background: white;
  transition: transform 0.55s var(--ease);
}
.total {
  color: #c1c8d5;
}
.sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
@media (max-width: 600px) {
  .scene-nav,
  .count {
    gap: 9px;
  }
  .count {
    font-size: 12px;
    margin-right: 4px;
  }
  .track {
    width: 43px;
  }
  .round {
    width: 39px;
    height: 39px;
  }
}
</style>
