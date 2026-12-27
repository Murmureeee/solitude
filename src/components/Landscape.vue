<script setup lang="ts">
import { onMounted, onUnmounted, useTemplateRef, watch } from 'vue'
import { gsap } from 'gsap'
import { assets, reduced, scenes } from '../content'
const { scene } = defineProps<{ scene: number }>()
const stage = useTemplateRef('stage')
let layers: HTMLImageElement[] = []
let last = scene
let revision = 0
onMounted(() => {
  layers = Array.from(stage.value!.querySelectorAll('img'))
  layers.forEach((img, i) => {
    img.style.opacity = i === scene ? '1' : '0'
  })
})
watch(
  () => scene,
  async (index) => {
    const ticket = ++revision
    const next = layers[index]!
    try {
      await next.decode()
    } catch {
      return
    }
    if (revision !== ticket || index === last) return
    // Keep the previous image opaque until the incoming layer fully covers it.
    gsap.killTweensOf(layers)
    layers.forEach((img, i) => {
      img.style.zIndex = i === index ? '2' : i === last ? '1' : '0'
      if (i !== index) img.style.opacity = i === last ? '1' : '0'
    })
    gsap.fromTo(
      next,
      { opacity: 0, scale: reduced.matches ? 1 : 1.035 },
      {
        opacity: 1,
        scale: 1,
        duration: reduced.matches ? 0 : 1.1,
        ease: 'power2.inOut',
      },
    )
    last = index
  },
)
onUnmounted(() => {
  revision++
  gsap.killTweensOf(layers)
})
</script>
<template>
  <div ref="stage" class="landscape" aria-hidden="true">
    <img
      v-for="(item, i) in scenes"
      :key="item.file"
      :class="item.file"
      :src="assets + item.file + '.webp'"
      :fetchpriority="i === scene ? 'high' : 'low'"
      alt=""
    />
    <div class="glints">
      <i
        v-for="n in 30"
        :key="n"
        :style="{
          left: ((n * 71.65) % 99) + '%',
          top: ((n * n * 7.1) % 45) + '%',
          animationDelay: -(n % 9) * 0.47 + 's',
          animationDuration: 3 + (n % 5) * 0.65 + 's',
        }"
      ></i>
    </div>
  </div>
</template>
<style scoped>
.landscape,
.landscape img,
.glints {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.landscape {
  background: linear-gradient(175deg, #031832, #10599a 53%, #080e1d);
  overflow: hidden;
  isolation: isolate;
}
.landscape img {
  filter: saturate(0.58);
  object-fit: cover;
  object-position: 56% 53%;
  opacity: 0;
}
.landscape .coast,
.landscape .aurora {
  filter: saturate(0.38);
}
.glints {
  z-index: 3;
}
.glints i {
  position: absolute;
  width: 2px;
  height: 2px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 0 6px 1px #a3e5ff;
  opacity: 0;
  animation: glow infinite;
}
.glints i:nth-child(7n)::before,
.glints i:nth-child(7n)::after {
  position: absolute;
  content: '';
  background: linear-gradient(transparent, white, transparent);
  inset: -6px 0.5px;
}
.glints i:nth-child(7n)::after {
  transform: rotate(90deg);
}
@keyframes glow {
  0%,
  48%,
  100% {
    opacity: 0;
    transform: scale(0.45);
  }
  72% {
    opacity: 0.93;
    transform: scale(1);
  }
}
@media (max-aspect-ratio: 6/5) {
  .landscape img {
    object-position: 70% 50%;
  }
}
@media (max-aspect-ratio: 3/4) {
  .landscape img {
    object-position: 73% 50%;
  }
  .landscape .coast {
    object-position: 69% 50%;
  }
  .landscape .aurora {
    object-position: 77% 50%;
  }
}
@media (max-aspect-ratio: 1/2) {
  .landscape .coast {
    object-position: 71% 50%;
  }
}
</style>
