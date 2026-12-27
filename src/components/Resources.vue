<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { ArrowUpRight, BookOpen, ExternalLink } from '@lucide/vue'
import { notes, resources } from '../content'

const { en } = defineProps<{ en: boolean }>()
const active = shallowRef<'notes' | 'stack'>('notes')
const groups = computed(() => [...new Set(resources.map((resource) => resource.group))])
</script>

<template>
  <div class="resources">
    <p class="intro text-mist leading-7">
      {{
        en
          ? 'A small reference shelf for the tools I use, the systems I build and the questions I keep returning to.'
          : '这里放我正在使用的技术、正在整理的笔记，以及会反复查阅的官方资料。'
      }}
    </p>

    <div class="resource-tabs" role="tablist" :aria-label="en ? 'Resources' : '资源分类'">
      <button
        type="button"
        role="tab"
        :aria-selected="active === 'notes'"
        @click="active = 'notes'"
      >
        <BookOpen :size="16" aria-hidden="true" />{{ en ? 'Notes' : '笔记' }}
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="active === 'stack'"
        @click="active = 'stack'"
      >
        <ExternalLink :size="16" aria-hidden="true" />{{ en ? 'Stack & docs' : '技术栈与文档' }}
      </button>
    </div>

    <div v-if="active === 'notes'" class="notes" role="tabpanel">
      <article v-for="note in notes" :key="note.title.en" class="note">
        <div class="note-meta">
          {{ en ? note.category.en : note.category.zh }} · {{ note.date }}
        </div>
        <h3>{{ en ? note.title.en : note.title.zh }}</h3>
        <p class="text-mist leading-7">{{ en ? note.summary.en : note.summary.zh }}</p>
      </article>
    </div>

    <div v-else class="stack" role="tabpanel">
      <section v-for="group in groups" :key="group" class="stack-group">
        <h3>{{ group }}</h3>
        <a
          v-for="resource in resources.filter((entry) => entry.group === group)"
          :key="resource.name"
          class="resource-card"
          :href="resource.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div>
            <strong>{{ resource.name }}</strong>
            <p class="text-mist">{{ en ? resource.reason.en : resource.reason.zh }}</p>
          </div>
          <ArrowUpRight :size="17" aria-hidden="true" />
        </a>
      </section>
    </div>
  </div>
</template>

<style scoped>
.resources {
  color: var(--white);
}
.intro {
  max-width: 650px;
  margin-bottom: 24px;
}
.resource-tabs {
  display: flex;
  gap: 22px;
  margin-bottom: 22px;
  border-bottom: 1px solid var(--line);
}
.resource-tabs button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 43px;
  border-bottom: 2px solid transparent;
  color: var(--muted);
  font-size: 14px;
}
.resource-tabs button[aria-selected='true'] {
  color: var(--white);
  border-color: var(--blue);
}
.notes {
  display: grid;
  gap: 1px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--line);
}
.note {
  padding: 22px;
  background: var(--panel);
}
.note-meta,
.stack-group h3 {
  color: var(--blue);
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.note h3 {
  margin: 8px 0 7px;
  font-size: 18px;
  font-weight: 550;
}
.stack {
  display: grid;
  gap: 24px;
}
.stack-group {
  display: grid;
  gap: 8px;
}
.stack-group h3 {
  margin-bottom: 2px;
}
.resource-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 15px 17px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: #071224;
  transition:
    border-color 0.25s,
    background-color 0.25s;
}
.resource-card strong {
  font-size: 15px;
  font-weight: 550;
}
.resource-card p {
  margin-top: 3px;
  font-size: 13px;
}
.resource-card svg {
  color: var(--muted);
  transition: transform 0.25s;
}
.resource-card:hover {
  border-color: var(--blue);
  background: #0b1a30;
}
.resource-card:hover svg {
  transform: translate(2px, -2px);
}
</style>
