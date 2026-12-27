<script setup lang="ts">
import { computed, defineAsyncComponent, watchEffect, shallowRef } from 'vue'
import { useEventListener, useTitle, useTimeoutFn } from '@vueuse/core'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { useSite } from './store'
import { showPanel, closePanel } from './router'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectGallery from './components/ProjectGallery.vue'
import StarLab from './components/StarLab.vue'
import AboutSection from './components/AboutSection.vue'
import ImmersiveMode from './components/ImmersiveMode.vue'
import ModalShell from './components/ModalShell.vue'
import QuickSearch from './components/QuickSearch.vue'
import ProjectDetail from './components/ProjectDetail.vue'

const DevTools = defineAsyncComponent(() => import('./components/DevTools.vue'))
const Resources = defineAsyncComponent(() => import('./components/Resources.vue'))
const site = useSite()
const { en, sound, scene, timer } = storeToRefs(site)
const route = useRoute()
const panel = computed(() => route.meta.panel)
const labPage = computed(() => route.name === 'lab')
const immersive = computed(() => panel.value === 'focus' || panel.value === 'scenery')
const completed = shallowRef(false)
const { start: clearNotice } = useTimeoutFn(() => (completed.value = false), 8000, {
  immediate: false,
})
function alertCompletion() {
  if (panel.value === 'focus') return
  completed.value = true
  clearNotice()
}
const title = computed(() => {
  if (!panel.value && route.name === 'lab') return en.value ? 'Lab' : '实验室'
  switch (panel.value) {
    case 'pilot':
      return 'Pilot'
    case 'nest-course':
      return 'nest-course'
    case 'json':
    case 'time':
    case 'regex':
    case 'uuid':
      return en.value ? 'Developer tools' : '开发工具'
    case 'resources':
      return en.value ? 'Notes & stack' : '笔记与技术栈'
    case 'search':
      return en.value ? 'Quick access' : '快捷搜索'
    case 'focus':
      return en.value ? 'Focus timer' : '专注计时'
    case 'scenery':
      return en.value ? 'Immersive mode' : '沉浸模式'
    default:
      return 'Murmure'
  }
})
useTitle(computed(() => (timer.value ? timer.value + ' · ' : '') + 'Solitude — ' + title.value))
watchEffect((cleanup) => {
  if (site.soundError) {
    const id = window.setTimeout(() => (site.soundError = false), 3500)
    cleanup(() => window.clearTimeout(id))
  }
})
useEventListener(window, 'keydown', (e) => {
  if (e.defaultPrevented || e.isComposing || document.querySelector('.universe.expanded')) return
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (panel.value === 'search') closePanel()
    else showPanel('search')
    return
  }
  if (e.altKey || e.metaKey || e.ctrlKey || e.target instanceof HTMLCanvasElement) return
  if (immersive.value || (!panel.value && window.scrollY < innerHeight * 0.5)) {
    if (e.key === 'ArrowRight') site.step(1)
    if (e.key === 'ArrowLeft') site.step(-1)
  }
})
</script>
<template>
  <SiteHeader
    :en
    :sound
    @audio="site.toggleAudio"
    @language="site.toggleLanguage"
    @search="showPanel('search')"
  />
  <main>
    <template v-if="labPage">
      <StarLab :en />
    </template>
    <template v-else>
      <HeroSection
        :en
        :scene
        :timer
        @step="site.step"
        @expand="showPanel('scenery')"
        @focus="showPanel('focus')"
      />
      <ProjectGallery :en />
      <AboutSection :en />
    </template>
  </main>
  <ImmersiveMode @complete="alertCompletion" :active="immersive" :focus="panel === 'focus'" />
  <ModalShell
    v-if="panel && !immersive"
    :key="['json', 'time', 'regex', 'uuid'].includes(panel) ? 'tools' : panel"
    :title
    :wide="panel === 'pilot' || panel === 'resources'"
  >
    <QuickSearch v-if="panel === 'search'" :en />
    <DevTools
      v-else-if="panel === 'json' || panel === 'time' || panel === 'regex' || panel === 'uuid'"
      :en
      @change="showPanel"
      :initial-tool="panel"
    />
    <ProjectDetail v-else-if="panel === 'pilot' || panel === 'nest-course'" :en :project="panel" />
    <Resources v-else-if="panel === 'resources'" :en />
  </ModalShell>
  <div
    v-if="completed"
    role="status"
    class="fixed bottom-10 left-1/2 -translate-x-1/2 p-4 z-40 bg-panel rounded-xl"
  >
    {{ en ? 'Focus session complete' : '本轮专注已完成' }}
  </div>
  <div
    v-if="site.soundError"
    role="alert"
    class="fixed bottom-10 left-1/2 -translate-x-1/2 p-4 z-40 bg-panel rounded-xl"
  >
    {{ en ? 'Audio is unavailable in this browser.' : '此浏览器暂时无法播放环境声。' }}
  </div>
</template>
