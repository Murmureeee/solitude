<script setup lang="ts">
import { computed, onBeforeUnmount, shallowRef, useTemplateRef, watch } from 'vue'
import { useElementVisibility, useEventListener } from '@vueuse/core'
import {
  Pause,
  Play,
  RotateCcw,
  Download,
  Maximize,
  Minimize,
  ArrowUpRight,
  Timer,
  Braces,
  Clock3,
  LoaderCircle,
} from '@lucide/vue'
import { reduced } from '../content'
import { showPanel } from '../router'
import type { createCosmos } from '../cosmos'

const { en } = defineProps<{ en: boolean }>()
const canvas = useTemplateRef('canvas')
const frame = useTemplateRef('frame')
const visible = useElementVisibility(canvas, { rootMargin: '350px' })
const engine = shallowRef<ReturnType<typeof createCosmos>>()
const paused = shallowRef(reduced.matches)
const shape = shallowRef(0)
const expanded = shallowRef(false)
const saving = shallowRef(false)
const error = shallowRef(false)
const shapes = computed(() =>
  en ? ['Galaxy', 'Trefoil', 'Bloom'] : ['旋涡星系', '三叶结', '星云花'],
)
const tools = computed(
  () =>
    [
      { name: 'focus', title: en ? 'Focus timer' : '专注计时', icon: Timer },
      { name: 'json', title: en ? 'JSON formatter' : 'JSON 格式化', icon: Braces },
      { name: 'time', title: en ? 'Unix time' : '时间戳换算', icon: Clock3 },
    ] as const,
)
const label = computed(() => ({
  pause: paused.value ? (en ? 'Play' : '播放') : en ? 'Pause' : '暂停',
  reset: en ? 'Reset view' : '重置视角',
  save: en ? 'Save wallpaper' : '保存壁纸',
  expand: expanded.value ? (en ? 'Exit fullscreen' : '退出全屏') : en ? 'Fullscreen' : '全屏',
}))
let loading = false
watch(visible, async (value) => {
  if (!value || loading || engine.value) return
  loading = true
  try {
    const mod = await import('../cosmos')
    if (!canvas.value) return
    const cosmos = mod.createCosmos(canvas.value)
    cosmos.setShape(shape.value)
    cosmos.setPaused(paused.value)
    engine.value = cosmos
  } catch {
    error.value = true
  } finally {
    loading = false
  }
})
watch(shape, (i) => engine.value?.setShape(i))
watch(paused, (value) => engine.value?.setPaused(value))
useEventListener(reduced, 'change', () => {
  paused.value = reduced.matches
})
async function save() {
  if (!engine.value || saving.value) return
  saving.value = true
  try {
    const blob = await engine.value.exportPng()
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = 'Solitude-' + ['Galaxy', 'Trefoil', 'Bloom'][shape.value] + '.png'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(link.href), 30000)
  } catch {
    error.value = true
  } finally {
    saving.value = false
  }
}
async function expand() {
  if (expanded.value) {
    if (document.fullscreenElement) await document.exitFullscreen()
    expanded.value = false
  } else {
    expanded.value = true
    try {
      await frame.value?.requestFullscreen?.()
    } catch {
      /* CSS fallback for embedded browsers. */
    }
  }
}
useEventListener(document, 'fullscreenchange', () => {
  expanded.value = document.fullscreenElement === frame.value
})
useEventListener(window, 'keydown', (e) => {
  if (e.key === 'Escape' && expanded.value && !document.fullscreenElement) expanded.value = false
})
onBeforeUnmount(() => engine.value?.destroy())
</script>
<template>
  <section id="lab" class="wrap section" aria-labelledby="lab-heading">
    <div class="section-head">
      <h2 id="lab-heading" class="section-title">{{ en ? 'Lab' : '实验室' }}</h2>
    </div>
    <div ref="frame" class="universe" :class="{ expanded }">
      <canvas
        ref="canvas"
        tabindex="0"
        :aria-label="
          en ? 'Rotate the stardust with arrow keys or dragging' : '拖动或使用方向键旋转星尘'
        "
      ></canvas>
      <div class="caption pointer-events-none">
        <h3 class="font-medium">{{ en ? 'Stardust' : '星尘' }}</h3>
        <p class="text-sm mt-1 text-mist">{{ en ? 'Drag to rotate' : '拖动旋转视角' }}</p>
      </div>
      <div class="controls flex items-center gap-2">
        <button
          class="round"
          :title="label.pause"
          :aria-label="label.pause"
          @click="paused = !paused"
        >
          <Play v-if="paused" /><Pause v-else />
        </button>
        <button
          class="round"
          :title="label.reset"
          :aria-label="label.reset"
          @click="engine?.resetView()"
        >
          <RotateCcw />
        </button>
        <button
          class="round"
          :title="label.save"
          :aria-label="label.save"
          :disabled="!engine || saving"
          @click="save"
        >
          <LoaderCircle v-if="saving" class="animate-spin" /><Download v-else />
        </button>
        <button class="round" :title="label.expand" :aria-label="label.expand" @click="expand">
          <Minimize v-if="expanded" /><Maximize v-else />
        </button>
      </div>
      <div class="options" role="group" :aria-label="en ? 'Change shape' : '切换形态'">
        <button v-for="(name, i) in shapes" :key="i" :aria-pressed="shape === i" @click="shape = i">
          {{ name }}
        </button>
      </div>
      <div v-if="error" class="absolute inset-x-0 top-1/2 text-center text-sm" role="alert">
        {{ en ? 'Unable to render the image. Please reload.' : '暂时无法生成图像，请刷新重试。' }}
      </div>
    </div>
    <div class="utilities grid gap-x-7 md:grid-cols-3 mt-5">
      <button
        v-for="entry in tools"
        :key="entry.name"
        class="flex items-center gap-4 border-b border-hairline py-6 text-left"
        @click="showPanel(entry.name)"
      >
        <component :is="entry.icon" class="text-ice" />{{ entry.title
        }}<ArrowUpRight class="ml-auto text-mist" />
      </button>
    </div>
  </section>
</template>
<style scoped>
.universe {
  position: relative;
  height: clamp(430px, min(44vw, 68svh), 675px);
  overflow: hidden;
  border-radius: 22px;
  background: #050b18;
  border: 1px solid var(--line);
  --pad: clamp(18px, 2.4vw, 38px);
}
.universe.expanded {
  position: fixed;
  inset: 0;
  z-index: 20;
  height: 100dvh;
  width: 100%;
  border-radius: 0;
  border: none;
}
:global(html:has(.universe.expanded)) {
  overflow: hidden;
}
canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: grab;
}
.universe:not(.expanded) canvas {
  touch-action: pan-y;
}
canvas:active {
  cursor: grabbing;
}
canvas:focus-visible {
  outline-offset: -4px;
}
.caption,
.controls,
.options {
  position: absolute;
}
.caption {
  top: var(--pad);
  left: var(--pad);
  font-size: 25px;
}
.controls {
  top: var(--pad);
  right: var(--pad);
}
.controls .round {
  border-color: var(--line);
}
.controls svg {
  width: 17px;
  height: 17px;
}
.options {
  bottom: 4.5%;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  white-space: nowrap;
  gap: 3px;
  border-radius: 30px;
  border: 1px solid var(--line);
  background: #101c309e;
  padding: 4px;
  backdrop-filter: blur(14px);
}
.options button {
  padding: 10px 22px;
  font-size: 14px;
  border-radius: 30px;
  color: #c9d5e6;
  transition:
    background-color 0.3s,
    color 0.3s;
}
.options button[aria-pressed='true'] {
  color: #101d30;
  background: var(--white);
}
.utilities button {
  font-size: 17px;
}
.utilities button:hover {
  color: var(--blue);
  border-color: var(--blue);
}
@media (max-width: 650px) {
  .caption {
    font-size: 18px;
  }
  .caption p {
    font-size: 11px;
  }
  .controls {
    gap: 5px;
  }
  .controls .round {
    width: 35px;
    height: 35px;
  }
  .options button {
    padding: 9px 14px;
    font-size: 13px;
  }
}
</style>
