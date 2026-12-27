<script setup lang="ts">
import { computed, shallowRef, useTemplateRef } from 'vue'
import { useEventListener } from '@vueuse/core'
import { Menu, X, FlaskConical, Timer, Braces, BookOpen } from '@lucide/vue'

const { en } = defineProps<{ en: boolean }>()
const emit = defineEmits<{ select: [id: string] }>()
const open = shallowRef(false)
const root = useTemplateRef('root')
const groups = computed(
  () =>
    [
      {
        title: en ? 'Experiment' : '实验',
        items: [
          {
            id: 'lab',
            title: en ? 'Stardust lab' : '星尘实验室',
            detail: en ? 'Particle rendering' : '粒子渲染实验',
            icon: FlaskConical,
          },
        ],
      },
      {
        title: en ? 'Tools' : '工具',
        items: [
          {
            id: 'focus',
            title: en ? 'Focus timer' : '专注计时',
            detail: en ? '15–60 minutes' : '15–60 分钟',
            icon: Timer,
          },
          {
            id: 'json',
            title: en ? 'Developer tools' : '开发工具',
            detail: en ? 'JSON, Unix time, Regex and UUID' : 'JSON、时间戳、Regex 和 UUID',
            icon: Braces,
          },
          {
            id: 'resources',
            title: en ? 'Notes and resources' : '笔记与资源',
            detail: en ? 'Notes, stack and official docs' : '笔记、技术栈与官方文档',
            icon: BookOpen,
          },
        ],
      },
    ] as const,
)

function select(id: string) {
  open.value = false
  emit('select', id)
}

useEventListener(document, 'pointerdown', (event) => {
  if (!root.value?.contains(event.target as Node)) open.value = false
})
useEventListener(window, 'keydown', (event) => {
  if (event.key === 'Escape') open.value = false
})
</script>

<template>
  <div ref="root" class="tools-menu">
    <button
      class="tools-trigger"
      type="button"
      :aria-label="en ? 'Open menu' : '打开菜单'"
      :aria-expanded="open"
      aria-haspopup="menu"
      @click="open = !open"
    >
      <X v-if="open" aria-hidden="true" />
      <Menu v-else aria-hidden="true" />
    </button>
    <div v-if="open" class="tools-popover" role="menu" :aria-label="en ? 'Menu' : '菜单'">
      <div v-for="group in groups" :key="group.title" class="tools-group">
        <p class="tools-label">{{ group.title }}</p>
        <button
          v-for="item in group.items"
          :key="item.id"
          class="tools-item"
          type="button"
          role="menuitem"
          @click="select(item.id)"
        >
          <component :is="item.icon" aria-hidden="true" />
          <span>
            <strong>{{ item.title }}</strong>
            <small>{{ item.detail }}</small>
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tools-menu {
  position: relative;
  z-index: 4;
}
.tools-trigger {
  display: inline-flex;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-radius: 50%;
  color: var(--white);
  flex: none;
  transition: background 0.25s;
}
.tools-trigger:hover {
  background: rgb(255 255 255 / 10%);
}
.tools-trigger svg {
  width: 20px;
  height: 20px;
}
.tools-popover {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: min(300px, calc(100vw - 2 * var(--gutter)));
  padding: 10px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: rgb(7 17 33 / 96%);
  box-shadow: 0 18px 60px rgb(0 0 0 / 38%);
  backdrop-filter: blur(22px);
}
.tools-group + .tools-group {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--line);
}
.tools-label {
  padding: 5px 10px 7px;
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.tools-item {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 11px;
  padding: 11px 10px;
  border-radius: 10px;
  text-align: left;
  transition: background 0.2s;
}
.tools-item:hover,
.tools-item:focus-visible {
  background: rgb(255 255 255 / 8%);
}
.tools-item > svg {
  width: 17px;
  height: 17px;
  flex: none;
  color: var(--blue);
}
.tools-item > span {
  display: grid;
  gap: 3px;
}
.tools-item strong {
  font-size: 13px;
  font-weight: 500;
}
.tools-item small {
  color: var(--muted);
  font-size: 11px;
}
@media (max-width: 740px) {
  .tools-popover {
    position: fixed;
    top: 74px;
    right: var(--gutter);
  }
}
</style>
