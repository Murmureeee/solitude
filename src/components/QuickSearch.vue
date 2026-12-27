<script setup lang="ts">
import { computed, shallowRef, watch, nextTick, onMounted, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import { groupBy } from 'es-toolkit'
import { ArrowRight, Search } from '@lucide/vue'
import { labNavigation, navigation, projects, type Panel, type Section } from '../content'
import { showPanel } from '../router'
const { en } = defineProps<{ en: boolean }>()
const router = useRouter()
const input = useTemplateRef('input')
const query = shallowRef('')
const cursor = shallowRef(0)
const entries = computed(() => {
  const section = en ? 'Navigate' : '页面'
  const work = en ? 'Projects' : '作品'
  const lab = en ? 'Experiences & tools' : '体验与工具'
  return [
    ...navigation.map((n) => ({ group: section, id: n.id, zh: n.zh, en: n.en })),
    { group: section, id: labNavigation.id, zh: labNavigation.zh, en: labNavigation.en },
    ...projects.map((p) => ({ group: work, id: p.id, zh: p.title, en: p.title })),
    { group: lab, id: 'scenery', zh: '沉浸模式', en: 'Immersive mode' },
    { group: lab, id: 'focus', zh: '专注计时', en: 'Focus timer' },
    { group: lab, id: 'json', zh: 'JSON 格式化', en: 'JSON formatter' },
    { group: lab, id: 'time', zh: '时间戳换算', en: 'Unix time' },
    { group: lab, id: 'regex', zh: 'Regex 测试', en: 'Regex tester' },
    { group: lab, id: 'uuid', zh: 'UUID 生成', en: 'UUID generator' },
    { group: lab, id: 'resources', zh: '笔记与技术栈', en: 'Notes & stack' },
  ] as const
})
const matches = computed(() => {
  const text = query.value.trim().toLowerCase()
  return entries.value.filter((it) =>
    [it.en, it.zh, it.id, it.id === 'lab' ? '星尘 粒子 stardust galaxy' : '']
      .join(' ')
      .toLowerCase()
      .includes(text),
  )
})
const groups = computed(() => groupBy(matches.value, (entry) => entry.group))
const active = computed(() => matches.value[cursor.value]?.id)
function choose(id?: Section | Panel) {
  if (!id) return
  if (id === 'home' || id === 'projects' || id === 'lab' || id === 'about')
    void router.replace({ name: id })
  else if (['json', 'time', 'regex', 'uuid', 'resources'].includes(id))
    void router.replace({ name: id })
  else showPanel(id)
}
function move(delta: number) {
  const len = matches.value.length
  if (!len) return
  cursor.value = (cursor.value + len + delta) % len
  void nextTick(() =>
    document.getElementById('hit-' + active.value)?.scrollIntoView({ block: 'nearest' }),
  )
}
watch(query, () => {
  cursor.value = 0
})
onMounted(() => void nextTick(() => input.value?.focus()))
</script>
<template>
  <label
    class="flex gap-3 items-center rounded-xl bg-midnight px-4 border border-hairline focus-within:border-ice"
  >
    <Search class="text-mist" />
    <input
      ref="input"
      class="w-full py-4"
      autocomplete="off"
      :aria-label="en ? 'Search' : '搜索'"
      :placeholder="en ? 'Find pages, projects and tools' : '搜索页面、作品和工具'"
      role="combobox"
      aria-expanded="true"
      aria-controls="results"
      :aria-activedescendant="active ? 'hit-' + active : undefined"
      v-model="query"
      @keydown.down.prevent="move(1)"
      @keydown.up.prevent="move(-1)"
      @keydown.enter.prevent="!$event.isComposing && choose(active)"
    />
  </label>
  <div id="results" role="listbox" class="max-h-[52dvh] overflow-y-auto mt-4">
    <div v-for="(items, group) in groups" :key="group" role="group" :aria-label="group">
      <p class="text-mist text-xs px-3 pt-4 pb-2">{{ group }}</p>
      <button
        v-for="it in items"
        :id="'hit-' + it.id"
        :key="it.id"
        class="result"
        role="option"
        :aria-selected="active === it.id"
        tabindex="-1"
        @pointermove="cursor = matches.findIndex((m) => m.id === it.id)"
        @click="choose(it.id)"
      >
        {{ en ? it.en : it.zh }}<ArrowRight v-if="active === it.id" />
      </button>
    </div>
  </div>
  <p v-if="!matches.length" class="py-6 text-center text-mist">
    {{ en ? 'No results' : '没有找到匹配项' }}
  </p>
</template>
<style scoped>
input:focus {
  outline: none;
}
.result {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  border-radius: 9px;
  padding: 10px 14px;
}
.result[aria-selected='true'] {
  background: #243853;
}
</style>
