<script setup lang="ts">
import { onMounted, onUnmounted, shallowRef } from 'vue'
import { Menu, X } from '@lucide/vue'
import { navigation, type Section } from '../content'
import BrandLink from './BrandLink.vue'
import SoundButton from './SoundButton.vue'
import ToolsMenu from './ToolsMenu.vue'

defineProps<{ en: boolean; sound: boolean }>()
const emit = defineEmits<{ language: []; audio: []; menu: [id: string] }>()
const current = shallowRef<Section>('home')
const menu = shallowRef(false)
const floating = shallowRef(false)
function update() {
  floating.value = window.scrollY > 54
  const threshold = Math.min(innerHeight * 0.38, 300)
  let id: Section = 'home'
  for (const section of navigation) {
    const block = document.getElementById(section.id)
    if (block && block.getBoundingClientRect().top <= threshold) id = section.id
  }
  current.value =
    window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3 ? 'about' : id
}
onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
})
onUnmounted(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
</script>
<template>
  <div
    v-if="menu"
    class="fixed inset-0 z-9 hidden bg-[rgb(2_10_23/45%)] max-[740px]:block"
    @click="menu = false"
  ></div>
  <header
    class="fixed inset-x-0 top-0 z-10 text-white transition-[background,backdrop-filter] duration-350"
    :class="
      (floating || menu) &&
      'bg-[rgb(6_14_28/82%)] backdrop-blur-[22px] shadow-[0_1px_rgb(255_255_255/6%)]'
    "
    @keydown.esc="menu = false"
  >
    <div
      class="wide grid h-[clamp(80px,10.6vh,112px)] grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-400 ease-(--ease) max-[740px]:h-17.5 max-[740px]:grid-cols-[1fr_auto]"
      :class="[
        floating && 'h-17.5',
        menu && 'max-[740px]:h-auto max-[740px]:grid-rows-[70px_auto]',
      ]"
    >
      <BrandLink @click="menu = false" />
      <nav
        id="nav"
        class="flex items-center gap-[clamp(30px,3.35vw,64px)] max-[900px]:gap-5.5 max-[740px]:order-3 max-[740px]:col-span-full max-[740px]:hidden max-[740px]:flex-col max-[740px]:items-stretch max-[740px]:gap-1 max-[740px]:py-2 max-[740px]:pb-5.5"
        :class="menu && 'max-[740px]:flex'"
        :aria-label="en ? 'Main' : '主导航'"
      >
        <RouterLink
          v-for="item in navigation"
          :key="item.id"
          :to="{ name: item.id }"
          class="site-nav-link relative px-0.5 py-3 text-[15px] font-medium tracking-[0.04em] text-[rgb(240_245_255/78%)] transition-colors duration-250 hover:text-white data-current:text-white"
          :data-current="item.id === current || undefined"
          @click="menu = false"
          >{{ en ? item.en : item.zh }}</RouterLink
        >
      </nav>
      <div
        class="flex items-center justify-self-end gap-2.5 max-[900px]:gap-1.75 max-[740px]:gap-0.5 max-[340px]:gap-0"
      >
        <span class="h-6 w-px bg-[#ffffff2b] max-[740px]:hidden" aria-hidden="true"></span>
        <div class="flex items-center gap-1">
          <ToolsMenu :en @select="(id) => emit('menu', id)" />
          <SoundButton :en :on="sound" @toggle="$emit('audio')" />
        </div>
        <span class="h-6 w-px bg-[#ffffff52] max-[740px]:hidden"></span>
        <div class="flex items-center gap-1.25">
          <button
            class="grid h-10 w-9 place-items-center text-[15px] font-[550] max-[340px]:w-7.5"
            :aria-label="en ? '切换到中文' : 'EN · Switch to English'"
            @click="$emit('language')"
          >
            {{ en ? '中' : 'EN' }}
          </button>
        </div>
        <button
          class="hidden -mr-1.75 h-10 w-9 place-items-center max-[340px]:w-7.5 max-[740px]:grid"
          :aria-label="en ? 'Menu' : '菜单'"
          :aria-expanded="menu"
          aria-controls="nav"
          @click="menu = !menu"
        >
          <X v-if="menu" class="h-5.5 w-5.5" /><Menu v-else class="h-5.5 w-5.5" />
        </button>
      </div>
    </div>
  </header>
</template>
