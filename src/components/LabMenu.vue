<script setup lang="ts">
import { computed, shallowRef, useTemplateRef } from 'vue'
import { useEventListener } from '@vueuse/core'
import { X, FlaskConical, Timer, Braces, Clock3, Hash, BookOpen } from '@lucide/vue'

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
            title: en ? 'Stardust' : '星尘实验',
            detail: en ? 'Particle rendering' : '粒子渲染',
            icon: FlaskConical,
          },
        ],
      },
      {
        title: en ? 'Productivity' : '效率',
        items: [
          {
            id: 'focus',
            title: en ? 'Focus timer' : '专注计时',
            detail: en ? '15–60 minutes' : '15–60 分钟',
            icon: Timer,
          },
        ],
      },
      {
        title: en ? 'Developer tools' : '开发工具',
        items: [
          {
            id: 'json',
            title: en ? 'JSON formatter' : 'JSON 格式化',
            detail: en ? 'Format and validate' : '格式化与校验',
            icon: Braces,
          },
          {
            id: 'time',
            title: en ? 'Unix time' : '时间戳换算',
            detail: en ? 'Seconds and milliseconds' : '秒、毫秒与日期',
            icon: Clock3,
          },
          {
            id: 'regex',
            title: en ? 'Regex tester' : 'Regex 测试',
            detail: en ? 'Match text locally' : '本地匹配文本',
            icon: Braces,
          },
          {
            id: 'uuid',
            title: en ? 'UUID generator' : 'UUID 生成',
            detail: en ? 'Create UUID v4' : '生成 UUID v4',
            icon: Hash,
          },
        ],
      },
      {
        title: en ? 'Notes & resources' : '笔记与资源',
        items: [
          {
            id: 'resources',
            title: en ? 'Notes and docs' : '笔记与技术文档',
            detail: en ? 'Stack and references' : '技术栈与官方资料',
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
  <div ref="root" class="lab-menu">
    <button
      class="menu-trigger"
      type="button"
      :aria-label="en ? 'Open lab menu' : '打开实验室菜单'"
      :aria-expanded="open"
      aria-haspopup="menu"
      @click="open = !open"
    >
      <X v-if="open" aria-hidden="true" />
      <FlaskConical v-else aria-hidden="true" />
      <span>{{ en ? 'Lab' : '实验室' }}</span>
    </button>
    <div v-if="open" class="menu-popover" role="menu" :aria-label="en ? 'Lab menu' : '实验室菜单'">
      <div v-for="group in groups" :key="group.title" class="menu-group">
        <p class="menu-label">{{ group.title }}</p>
        <button
          v-for="item in group.items"
          :key="item.id"
          class="menu-item"
          type="button"
          role="menuitem"
          @click="select(item.id)"
        >
          <component :is="item.icon" aria-hidden="true" />
          <span class="menu-copy">
            <strong>{{ item.title }}</strong>
            <small>{{ item.detail }}</small>
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lab-menu {
  position: relative;
  z-index: 4;
}
.menu-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 13px;
  border: 1px solid var(--line);
  border-radius: 10px;
  color: var(--white);
  background: rgb(12 25 45 / 65%);
  font-size: 13px;
  letter-spacing: 0.04em;
  backdrop-filter: blur(12px);
  transition:
    background 0.2s,
    border-color 0.2s;
}
.menu-trigger:hover,
.menu-trigger[aria-expanded='true'] {
  background: rgb(30 53 82 / 85%);
  border-color: #a9cdf866;
}
.menu-trigger svg {
  width: 16px;
  height: 16px;
}
.menu-popover {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: min(320px, calc(100vw - 2 * var(--gutter)));
  padding: 10px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: rgb(7 17 33 / 95%);
  box-shadow: 0 18px 60px rgb(0 0 0 / 38%);
  backdrop-filter: blur(22px);
}
.menu-group + .menu-group {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--line);
}
.menu-label {
  padding: 5px 10px 4px;
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.menu-item {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 11px;
  padding: 10px;
  border-radius: 10px;
  text-align: left;
  transition: background 0.2s;
}
.menu-item:hover,
.menu-item:focus-visible {
  background: rgb(255 255 255 / 8%);
}
.menu-item > svg {
  width: 17px;
  height: 17px;
  flex: none;
  color: var(--blue);
}
.menu-copy {
  display: grid;
  gap: 3px;
}
.menu-copy strong {
  font-size: 13px;
  font-weight: 500;
}
.menu-copy small {
  color: var(--muted);
  font-size: 11px;
}
@media (max-width: 650px) {
  .menu-popover {
    position: fixed;
    top: 74px;
    right: var(--gutter);
  }
}
@media (max-width: 740px) {
  .menu-trigger {
    width: 40px;
    padding: 0;
    justify-content: center;
  }
  .menu-trigger span {
    display: none;
  }
}
</style>
