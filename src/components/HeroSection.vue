<script setup lang="ts">
import { onMounted, onUnmounted, useTemplateRef } from 'vue'
import { gsap } from 'gsap'
import { ArrowDown, ArrowUpRight, Maximize, Timer } from '@lucide/vue'
import { assets, github } from '../content'
import { useMeteor } from '../composables/useMeteor'
import Landscape from './Landscape.vue'
import SceneNav from './SceneNav.vue'

defineProps<{ scene: number; en: boolean; timer: string }>()
const emit = defineEmits<{ step: [delta: number]; expand: []; focus: [] }>()
const shoot = useMeteor()
const hero = useTemplateRef('hero')
let motion: gsap.MatchMedia
onMounted(() => {
  motion = gsap.matchMedia()
  motion.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const scope = hero.value!
      const elements = scope.querySelectorAll('[data-intro]')
      gsap.from(elements, {
        opacity: 0,
        y: 24,
        duration: 1,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
      gsap.from('.scenic', { scale: 1.055, duration: 2.25, ease: 'power3.out' })
      gsap.to('.scenic', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    },
    hero.value!,
  )
})
onUnmounted(() => motion.revert())
let touchX = 0,
  touchY = 0
function start(e: TouchEvent) {
  touchX = e.touches[0].clientX
  touchY = e.touches[0].clientY
}
function end(e: TouchEvent) {
  const dx = e.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 65 && Math.abs(e.changedTouches[0].clientY - touchY) < Math.abs(dx) * 0.5)
    emit('step', dx > 0 ? -1 : 1)
}
</script>
<template>
  <section
    id="home"
    ref="hero"
    class="hero"
    @click="shoot"
    :class="{ 'is-coast': scene === 1 }"
    @touchstart.passive="start"
    @touchend.passive="end"
  >
    <div class="scenic"><Landscape :scene /></div>
    <div class="wrap intro">
      <p data-intro class="hello">
        <svg width="53" height="16" viewBox="0 0 53 16" fill="currentColor" aria-hidden="true">
          <path d="M8 0Q8.8 7.2 16 8Q8.8 8.8 8 16Q7.1 8.8 0 8Q7.1 7.2 8 0Z" />
          <path stroke="currentColor" d="M23 8H53" />
        </svg>
        {{ en ? 'Hi, I’m' : '你好，我是' }}
      </p>
      <h1 data-intro>Murmure</h1>
      <p data-intro class="description">
        {{
          en
            ? 'Full-stack developer focused on AI tools and developer experience.'
            : '全栈开发者，专注于 AI 工具与开发体验。'
        }}
      </p>
      <div data-intro class="links">
        <RouterLink to="/projects" class="pill light"
          >{{ en ? 'Explore work' : '探索作品' }} <ArrowDown
        /></RouterLink>
        <a class="pill github" :href="github" target="_blank" rel="noopener noreferrer"
          ><img :src="assets + 'github.svg'" alt="" width="19" height="19" />GitHub <ArrowUpRight
        /></a>
      </div>
    </div>
    <div class="wide foot">
      <RouterLink class="scroll" to="/projects" :aria-label="en ? 'Scroll down' : '向下滚动'">
        <span class="mouse"></span><span class="hint">{{ en ? 'Scroll down' : '向下滚动' }}</span>
      </RouterLink>
      <button v-if="timer" class="timer" @click="emit('focus')"><Timer />{{ timer }}</button>
      <div class="switcher">
        <SceneNav :scene :en @step="emit('step', $event)" />
        <button
          class="expand"
          :aria-label="en ? 'Immersive mode' : '沉浸模式'"
          :title="en ? 'Immersive mode' : '沉浸模式'"
          @click="emit('expand')"
        >
          <Maximize />
        </button>
      </div>
    </div>
  </section>
</template>
<style scoped>
.hero {
  display: flex;
  align-items: center;
  height: 100vh;
  height: 100svh;
  min-height: 560px;
  isolation: isolate;
  position: relative;
  overflow: hidden;
  color: white;
}
.scenic,
.hero::before {
  position: absolute;
  inset: 0;
  z-index: -2;
}
.hero::before {
  content: '';
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(90deg, rgba(1, 9, 27, 0.36), rgba(0, 12, 34, 0.16) 42%, transparent 68%),
    linear-gradient(0deg, #040e20b0, transparent 23%, transparent 78%, #020e2850);
}
.intro {
  position: relative;
  margin-top: 1vh;
}
.hello {
  display: flex;
  align-items: center;
  gap: 15px;
  font-size: clamp(16px, 1.28vw, 21px);
  font-weight: 450;
  letter-spacing: 0.14em;
  line-height: 1.5;
  color: #edf4ff;
}
.hello svg {
  color: #bedcff;
}
h1 {
  margin: clamp(24px, 2.1vw, 42px) 0 0 -0.045em;
  font-family: var(--serif);
  font-size: clamp(110px, 10.8vw, 193px);
  line-height: 0.94;
  letter-spacing: -0.036em;
  font-weight: 350;
  font-variation-settings: 'opsz' 54;
}
.description {
  margin: clamp(8px, 1.15vw, 22px) 0 0;
  font-size: clamp(17px, 1.38vw, 23px);
  letter-spacing: 0.065em;
  line-height: 1.75;
  color: #f1f6ff;
  text-shadow: 0 1px 16px #001532bb;
}
:lang(en) .description,
:lang(en) .hello {
  letter-spacing: 0.01em;
}
:lang(en) .description {
  max-width: min(32em, 58vw);
  text-wrap: balance;
}
.links {
  display: flex;
  gap: 16px;
  margin-top: clamp(31px, 3.1vw, 52px);
}
.links a {
  height: clamp(49px, 3.8vw, 58px);
  padding: 0 clamp(23px, 2vw, 34px);
}
.links .light {
  gap: 18px;
  letter-spacing: 0.04em;
}
.github {
  gap: 9px;
  background: rgb(8 27 56 / 20%);
  border-color: rgb(255 255 255 / 45%);
  font-size: 16px;
}
.github svg {
  width: 16px;
  height: 16px;
}
.links svg {
  transition: transform 0.35s var(--ease);
}
.light:hover svg {
  transform: translateY(3px);
}
.github:hover svg {
  transform: translate(2px, -2px);
}
.foot {
  position: absolute;
  inset: auto 0 clamp(36px, 5.5vh, 75px);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.scroll,
.switcher,
.expand,
.timer {
  display: flex;
  align-items: center;
}
.scroll {
  gap: 13px;
  height: 42px;
  font-size: 13px;
  color: #e1eafa;
  letter-spacing: 0.1em;
}
.mouse {
  width: 18px;
  height: 28px;
  border: 1.5px solid #ffffffcf;
  border-radius: 10px;
  position: relative;
}
.mouse::after {
  content: '';
  position: absolute;
  top: 5px;
  left: calc(50% - 1px);
  width: 2px;
  height: 6px;
  background: #fff;
  border-radius: 2px;
  animation: roll 2.5s infinite;
}
@keyframes roll {
  0%,
  18% {
    opacity: 0;
    transform: translateY(-2px);
  }
  34% {
    opacity: 1;
  }
  80%,
  100% {
    opacity: 0;
    transform: translateY(7px);
  }
}
.expand {
  margin-left: 22px;
  padding-left: 22px;
  height: 40px;
  position: relative;
}
.expand::before {
  content: '';
  height: 19px;
  width: 1px;
  background: #ffffff50;
  position: absolute;
  left: 0;
}
.expand svg {
  width: 19px;
  height: 19px;
  transition: transform 0.3s;
}
.expand:hover svg {
  transform: scale(1.16);
}
.timer {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  gap: 7px;
  font-variant-numeric: tabular-nums;
}
@media (max-width: 1050px) {
  h1 {
    font-size: 12.5vw;
  }
}
@media (max-width: 740px), (max-aspect-ratio: 3/4) {
  .hero {
    min-height: 550px;
    align-items: flex-start;
  }
  .hero::before {
    background:
      linear-gradient(180deg, #010b23a8 0%, #0314356b 40%, transparent 62%, #010b24a8),
      linear-gradient(90deg, #0213324d, transparent);
  }
  .intro {
    margin-top: clamp(130px, 23svh, 280px);
  }
  .hello {
    font-size: 16px;
    gap: 10px;
  }
  .hello svg {
    width: 40px;
  }
  h1 {
    font-size: min(20vw, 136px);
    margin-top: 22px;
  }
  .description {
    font-size: clamp(14px, 3.7vw, 18px);
    letter-spacing: 0.02em;
  }
  :lang(en) .description {
    max-width: 26em;
    line-height: 1.5;
  }
  .links {
    margin-top: 26px;
    gap: 12px;
  }
  .links a {
    min-height: 0;
    height: 45px;
    padding: 0 19px;
    font-size: 14px;
  }
  .links .light {
    gap: 10px;
  }
  .foot {
    bottom: max(27px, env(safe-area-inset-bottom));
  }
  .expand {
    margin-left: 15px;
    padding-left: 15px;
  }
  .hint {
    display: none;
  }
  .timer {
    left: 0;
    top: -35px;
    transform: none;
  }
}
@media (max-width: 600px) {
  .intro {
    margin-top: clamp(110px, 20svh, 205px);
  }

  .is-coast::before {
    background:
      linear-gradient(90deg, #02123187, transparent),
      linear-gradient(180deg, #08133485, transparent 65%, #040e23bd);
  }
  .description {
    max-width: 85%;
  }
}
@media (max-width: 370px) {
  .description {
    font-size: 13px;
    max-width: 100%;
  }
  .links a {
    padding: 0 14px;
  }
  .intro {
    margin-top: 16svh;
  }
}
@media (max-height: 680px) and (min-width: 741px) {
  h1 {
    font-size: min(10vw, 130px);
  }
  .links {
    margin-top: 22px;
  }
  .foot {
    bottom: 24px;
  }
}
@media (max-height: 550px) and (orientation: landscape) {
  .hero {
    min-height: 340px;
    align-items: center;
  }
  .intro {
    margin-top: 22px;
  }
  :lang(en) .description {
    max-width: 75vw;
    font-size: 13px;
  }
  .hello {
    font-size: 14px;
  }
  h1 {
    font-size: 76px;
    margin-top: 14px;
  }
  .description {
    font-size: 14px;
    margin: 0;
  }
  .links {
    margin-top: 16px;
  }
  .links a {
    min-height: 0;
    height: 40px;
  }
  .foot {
    bottom: 10px;
  }
  .description {
    max-width: 100%;
  }
}
</style>
