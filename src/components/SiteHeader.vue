<script setup lang="ts">
import { onMounted, onUnmounted, shallowRef } from 'vue'
import { Menu, X, Search, FlaskConical } from '@lucide/vue'
import { labNavigation, navigation, shortcut, type Section } from '../content'
import BrandLink from './BrandLink.vue'
import SoundButton from './SoundButton.vue'
import { useRoute } from 'vue-router'

defineProps<{ en: boolean; sound: boolean }>()
defineEmits<{ language: []; audio: []; search: [] }>()
const current = shallowRef<Section>('home')
const menu = shallowRef(false)
const floating = shallowRef(false)
const route = useRoute()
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
  <div v-if="menu" class="veil" @click="menu = false"></div>
  <header :class="{ floating, menu }" @keydown.esc="menu = false">
    <div class="wide bar">
      <BrandLink @click="menu = false" />
      <nav id="nav" :aria-label="en ? 'Main' : '主导航'">
        <RouterLink
          v-for="item in navigation"
          :key="item.id"
          :to="{ name: item.id }"
          :data-current="item.id === current || undefined"
          @click="menu = false"
          >{{ en ? item.en : item.zh }}</RouterLink
        >
      </nav>
      <div class="actions">
        <RouterLink
          class="lab-entry"
          :to="{ name: labNavigation.id }"
          :data-current="route.name === labNavigation.id || undefined"
          @click="menu = false"
        >
          <FlaskConical aria-hidden="true" />
          <span>{{ en ? labNavigation.en : labNavigation.zh }}</span>
        </RouterLink>
        <SoundButton :en :on="sound" @toggle="$emit('audio')" />
        <span class="divider"></span>
        <button
          class="language"
          :aria-label="en ? '切换到中文' : 'EN · Switch to English'"
          @click="$emit('language')"
        >
          {{ en ? '中' : 'EN' }}
        </button>
        <button
          class="quick"
          :aria-label="(en ? 'Quick access' : '快捷搜索') + ' ' + shortcut"
          aria-keyshortcuts="Meta+k Control+k"
          @click="
            menu = false;
            $emit('search')
          "
        >
          <Search /><kbd>{{ shortcut }}</kbd>
        </button>
        <button
          class="hamburger"
          :aria-label="en ? 'Menu' : '菜单'"
          :aria-expanded="menu"
          aria-controls="nav"
          @click="menu = !menu"
        >
          <X v-if="menu" /><Menu v-else />
        </button>
      </div>
    </div>
  </header>
</template>
<style scoped>
header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 10;
  color: white;
  transition:
    background 0.35s,
    backdrop-filter 0.4s;
}
.bar {
  height: clamp(80px, 10.6vh, 112px);
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  transition: height 0.4s var(--ease);
}
.floating,
.menu {
  background: rgb(6 14 28 / 82%);
  backdrop-filter: blur(22px);
  box-shadow: 0 1px rgb(255 255 255 / 6%);
}
.floating .bar {
  height: 70px;
}
nav,
.actions {
  display: flex;
  align-items: center;
}
nav {
  gap: clamp(30px, 3.35vw, 64px);
}
nav a {
  position: relative;
  padding: 12px 2px;
  font-size: 15px;
  letter-spacing: 0.04em;
  font-weight: 500;
  color: rgb(240 245 255 / 78%);
  transition: color 0.25s;
}
nav a:hover,
nav a[data-current] {
  color: white;
}
nav a::after {
  position: absolute;
  left: 50%;
  bottom: 1px;
  content: '';
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: white;
  transform: translateX(-50%) scale(0);
  transition: transform 0.3s var(--ease);
}
nav a[data-current]::after {
  transform: translateX(-50%);
  box-shadow: 0 0 8px #bbdcff;
}
.actions {
  justify-self: end;
  gap: 11px;
}
.lab-entry {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 10px;
  margin-right: 3px;
  border-right: 1px solid #ffffff2b;
  color: rgb(240 245 255 / 62%);
  font-size: 13px;
  letter-spacing: 0.04em;
  transition:
    color 0.25s,
    background 0.25s;
}
.lab-entry svg {
  width: 15px;
  height: 15px;
}
.lab-entry:hover,
.lab-entry[data-current] {
  color: white;
}
.lab-entry[data-current] {
  background: rgb(255 255 255 / 7%);
  border-radius: 8px;
}
.divider {
  width: 1px;
  height: 16px;
  background: #ffffff52;
}
.language,
.hamburger {
  display: grid;
  place-items: center;
  width: 36px;
  height: 42px;
  font-weight: 550;
  font-size: 15px;
}
.quick {
  height: 32px;
  padding: 0 10px;
  margin-left: 5px;
  display: flex;
  gap: 9px;
  align-items: center;
  background: rgb(255 255 255 / 5%);
  border: 1px solid #ffffff40;
  border-radius: 9px;
  color: #f2f6ff;
  transition: background 0.2s;
}
.quick:hover {
  background: rgb(255 255 255 / 16%);
}
.quick svg {
  width: 15px;
  height: 15px;
}
.quick kbd {
  font:
    500 13px 'DM Sans Variable',
    sans-serif;
}
.hamburger,
.veil {
  display: none;
}
@media (max-width: 900px) {
  .actions {
    gap: 7px;
  }
  .lab-entry {
    padding: 0 8px;
    margin-right: 0;
  }
  nav {
    gap: 22px;
  }
  .quick {
    padding: 0 7px;
    margin: 0;
  }
  .quick kbd {
    display: none;
  }
}
@media (max-width: 740px) {
  .veil {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 9;
    background: rgb(2 10 23 / 45%);
  }
  .bar,
  .floating .bar {
    height: 70px;
    grid-template-columns: 1fr auto;
  }
  .hamburger {
    display: grid;
    margin-right: -7px;
  }
  .hamburger svg {
    width: 22px;
    height: 22px;
  }
  .actions {
    gap: 2px;
  }
  .lab-entry {
    height: 42px;
    padding: 0 5px;
    margin-right: 0;
    border-right: 0;
  }
  .lab-entry span {
    display: none;
  }
  .divider {
    display: none;
  }
  .quick {
    background: none;
    border: none;
    height: 42px;
  }
  .quick svg {
    width: 19px;
    height: 19px;
  }
  nav {
    display: none;
    grid-column: 1/-1;
    order: 3;
    flex-direction: column;
    gap: 4px;
    align-items: stretch;
    padding: 8px 0 22px;
  }
  .menu nav {
    display: flex;
  }
  .menu .bar {
    height: auto;
    grid-template-rows: 70px auto;
  }
  nav a[data-current]::after {
    left: auto;
    right: 8px;
    bottom: 50%;
  }
}
@media (max-width: 340px) {
  .actions {
    gap: 0;
  }
  .language,
  .hamburger {
    width: 30px;
  }
}
</style>
