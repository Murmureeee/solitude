<script setup lang="ts">
import QuickSearch from './QuickSearch.vue'

defineProps<{ en: boolean }>()
</script>

<template>
  <section class="wrap section search-page" aria-labelledby="search-heading">
    <div class="section-head">
      <div>
        <p class="eyebrow">{{ en ? 'Quick access' : '快捷访问' }}</p>
        <h1 id="search-heading" class="section-title">{{ en ? 'Search' : '搜索' }}</h1>
        <p class="intro text-mist">
          {{ en ? 'Find pages, projects and local tools.' : '查找页面、项目和本地工具。' }}
        </p>
      </div>
    </div>
    <div class="search-box">
      <QuickSearch :en />
    </div>
  </section>
</template>

<style scoped>
.search-page {
  min-height: 100dvh;
}
.eyebrow {
  margin-bottom: 8px;
  color: var(--blue);
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.intro {
  margin-top: 12px;
  font-size: 15px;
}
.search-box {
  width: min(100%, 760px);
}
</style>
