import { computed, onScopeDispose, shallowRef, watch } from 'vue'
import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import { scenes } from './content'
import { Ambience } from './ambience'

export const useSite = defineStore('site', () => {
  const language = useLocalStorage('solitude.language', 'zh')
  const en = computed(() => language.value === 'en')
  const scene = shallowRef(0)
  const sound = shallowRef(false)
  const timer = shallowRef('')
  const soundError = shallowRef(false)
  const ambience = new Ambience()
  function toggleLanguage() {
    language.value = en.value ? 'zh' : 'en'
  }
  function step(delta: number) {
    scene.value = (scene.value + delta + scenes.length) % scenes.length
    ambience.setScene(scene.value)
  }
  async function toggleAudio() {
    soundError.value = false
    sound.value = !sound.value
    try {
      await ambience.setEnabled(sound.value)
    } catch {
      sound.value = false
      soundError.value = true
      ambience.dispose()
    }
  }
  watch(
    en,
    (value) => {
      document.documentElement.lang = value ? 'en' : 'zh-CN'
    },
    { immediate: true },
  )
  onScopeDispose(() => ambience.dispose())
  return { language, en, scene, sound, timer, soundError, toggleLanguage, toggleAudio, step }
})
