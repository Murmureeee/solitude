<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { ArrowUpRight, BookOpen, ExternalLink } from '@lucide/vue'
import { notes, resources } from '../content'

const { en } = defineProps<{ en: boolean }>()
const active = shallowRef<'notes' | 'stack'>('notes')
const groups = computed(() => [...new Set(resources.map((resource) => resource.group))])
</script>

<template>
  <div class="text-white">
    <p class="mb-6 max-w-162.5 text-mist leading-7">
      {{
        en
          ? 'A small reference shelf for the tools I use, the systems I build and the questions I keep returning to.'
          : '这里放我正在使用的技术、正在整理的笔记，以及会反复查阅的官方资料。'
      }}
    </p>

    <div
      class="tabs tabs-border mb-5.5 gap-5.5 border-hairline"
      role="tablist"
      :aria-label="en ? 'Resources' : '资源分类'"
    >
      <button
        type="button"
        role="tab"
        :aria-selected="active === 'notes'"
        class="tab inline-flex min-h-10.75 items-center gap-2 border-b-2 border-transparent px-0 text-sm text-mist transition-colors"
        :class="active === 'notes' && 'border-ice text-white'"
        @click="active = 'notes'"
      >
        <BookOpen :size="16" aria-hidden="true" />{{ en ? 'Notes' : '笔记' }}
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="active === 'stack'"
        class="tab inline-flex min-h-10.75 items-center gap-2 border-b-2 border-transparent px-0 text-sm text-mist transition-colors"
        :class="active === 'stack' && 'border-ice text-white'"
        @click="active = 'stack'"
      >
        <ExternalLink :size="16" aria-hidden="true" />{{ en ? 'Stack & docs' : '技术栈与文档' }}
      </button>
    </div>

    <div
      v-if="active === 'notes'"
      class="grid gap-px overflow-hidden rounded-[14px] border border-hairline bg-hairline"
      role="tabpanel"
    >
      <article v-for="note in notes" :key="note.title.en" class="bg-panel p-5.5">
        <div class="text-xs uppercase tracking-[0.06em] text-ice">
          {{ en ? note.category.en : note.category.zh }} · {{ note.date }}
        </div>
        <h3 class="mt-2 mb-1.75 text-lg font-semibold">
          {{ en ? note.title.en : note.title.zh }}
        </h3>
        <p class="text-mist leading-7">{{ en ? note.summary.en : note.summary.zh }}</p>
      </article>
    </div>

    <div v-else class="grid gap-6" role="tabpanel">
      <section v-for="group in groups" :key="group" class="grid gap-2">
        <h3 class="mb-0.5 text-xs uppercase tracking-[0.06em] text-ice">{{ group }}</h3>
        <a
          v-for="resource in resources.filter((entry) => entry.group === group)"
          :key="resource.name"
          class="group flex items-center justify-between gap-4.5 rounded-[10px] border border-hairline bg-[#071224] px-4.25 py-3.75 transition-[border-color,background-color] hover:border-ice hover:bg-[#0b1a30]"
          :href="resource.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div>
            <strong class="text-[15px] font-semibold">{{ resource.name }}</strong>
            <p class="mt-0.75 text-[13px] text-mist">
              {{ en ? resource.reason.en : resource.reason.zh }}
            </p>
          </div>
          <ArrowUpRight
            class="text-mist transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            :size="17"
            aria-hidden="true"
          />
        </a>
      </section>
    </div>
  </div>
</template>
