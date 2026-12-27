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
  <div ref="root" class="relative z-[4]">
    <button
      class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-white/10"
      type="button"
      :aria-label="en ? 'Open menu' : '打开菜单'"
      :aria-expanded="open"
      aria-haspopup="menu"
      @click="open = !open"
    >
      <X v-if="open" aria-hidden="true" />
      <Menu v-else aria-hidden="true" />
    </button>
    <div
      v-if="open"
      class="absolute right-0 top-[calc(100%+10px)] w-[min(300px,calc(100vw-2*var(--gutter)))] rounded-2xl border border-hairline bg-[rgb(7_17_33_/_96%)] p-2.5 shadow-[0_18px_60px_rgb(0_0_0_/_38%)] backdrop-blur-[22px] max-[740px]:fixed max-[740px]:right-[var(--gutter)] max-[740px]:top-[74px]"
      role="menu"
      :aria-label="en ? 'Menu' : '菜单'"
    >
      <div
        v-for="(group, groupIndex) in groups"
        :key="group.title"
        :class="groupIndex > 0 ? 'mt-2 border-t border-hairline pt-2' : ''"
      >
        <p class="px-2.5 pb-1.5 pt-1 text-[10px] uppercase tracking-[0.12em] text-mist">
          {{ group.title }}
        </p>
        <button
          v-for="item in group.items"
          :key="item.id"
          class="flex w-full items-center gap-[11px] rounded-[10px] px-2.5 py-[11px] text-left transition-colors hover:bg-white/[8%] focus-visible:bg-white/[8%]"
          type="button"
          role="menuitem"
          @click="select(item.id)"
        >
          <component
            :is="item.icon"
            class="h-[17px] w-[17px] shrink-0 text-ice"
            aria-hidden="true"
          />
          <span class="grid gap-[3px]">
            <strong class="text-[13px] font-medium">{{ item.title }}</strong>
            <small class="text-[11px] text-mist">{{ item.detail }}</small>
          </span>
        </button>
      </div>
    </div>
  </div>
</template>
