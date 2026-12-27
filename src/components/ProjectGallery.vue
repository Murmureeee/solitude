<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { ArrowUpRight, BookOpen, Code2, Filter } from '@lucide/vue'
import { assets, github, projects, type ProjectCategory } from '../content'

const { en } = defineProps<{ en: boolean }>()
type ProjectFilter = ProjectCategory | 'all'

const filter = shallowRef<ProjectFilter>('all')
const filters = computed(
  () =>
    [
      { id: 'all', zh: '全部', en: 'All' },
      { id: 'product', zh: '产品', en: 'Products' },
      { id: 'course', zh: '课程', en: 'Courses' },
    ] as const,
)
const visibleProjects = computed(() =>
  filter.value === 'all'
    ? projects
    : projects.filter((project) => project.category === filter.value),
)
</script>

<template>
  <section id="projects" class="wrap section" aria-labelledby="works">
    <div class="section-head">
      <div>
        <h2 id="works" class="section-title">{{ en ? 'Selected work' : '精选作品' }}</h2>
        <p class="count text-mist mt-2">
          {{ projects.length.toString().padStart(2, '0') }}
          {{ en ? 'projects in progress and in use' : '个正在迭代或实际使用的项目' }}
        </p>
      </div>
      <a
        class="link"
        :href="github + '?tab=repositories'"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ en ? 'All repositories' : '全部仓库' }}<ArrowUpRight />
      </a>
    </div>

    <p class="section-intro text-mist leading-8">
      {{
        en
          ? 'I turn everyday engineering problems into focused tools, reusable systems and practical learning paths.'
          : '我把日常开发中的问题，做成专注的工具、可复用的系统和可以跟着实践的学习路径。'
      }}
    </p>

    <div class="filters" role="group" :aria-label="en ? 'Filter projects' : '筛选项目'">
      <Filter :size="16" aria-hidden="true" />
      <button
        v-for="item in filters"
        :key="item.id"
        type="button"
        :aria-pressed="filter === item.id"
        @click="filter = item.id"
      >
        {{ en ? item.en : item.zh }}
      </button>
    </div>

    <div class="features grid gap-x-8 gap-y-14 md:grid-cols-2">
      <article v-for="project in visibleProjects" :key="project.id" class="project-card">
        <div class="art" :class="project.id" aria-hidden="true">
          <img
            v-if="project.id === 'pilot'"
            class="screen"
            :src="assets + 'pilot-workbench-dark.webp'"
            width="804"
            height="510"
            loading="lazy"
            decoding="async"
            alt=""
          />
          <div v-else class="course-card">
            <div class="course-topline"><BookOpen :size="18" /><span>WorkHub</span></div>
            <strong>{{
              en ? 'From the first request to delivery' : '从第一个请求走到交付'
            }}</strong>
            <div class="course-steps">
              <span>01 NestJS</span><span>02 Data</span><span>03 Deploy</span>
            </div>
          </div>
        </div>

        <div class="project-meta">
          <span>{{ project.year }}</span>
          <span>{{ en ? project.status.en : project.status.zh }}</span>
          <span>{{ en ? project.role.en : project.role.zh }}</span>
        </div>
        <h3 class="mt-3">
          <RouterLink
            :to="{ name: project.id }"
            class="project-title flex w-full items-center justify-between"
          >
            {{ project.title }}<ArrowUpRight />
          </RouterLink>
        </h3>
        <p class="text-mist mt-2 text-[15px] leading-7">{{ en ? project.en : project.zh }}</p>

        <div class="workflow" :aria-label="en ? 'Project workflow' : '项目流程'">
          <span v-for="(step, index) in en ? project.workflow.en : project.workflow.zh" :key="step">
            <i>{{ String(index + 1).padStart(2, '0') }}</i>{{ step }}
          </span>
        </div>
        <div class="tags flex flex-wrap gap-2 mt-5">
          <span v-for="tech in project.tech" :key="tech">{{ tech }}</span>
        </div>

        <div class="project-actions">
          <RouterLink :to="{ name: project.id }" class="link">
            {{ en ? 'View case' : '查看案例' }}<ArrowUpRight />
          </RouterLink>
          <a class="link" :href="project.links.primary" target="_blank" rel="noopener noreferrer">
            {{ en ? project.links.primaryLabel.en : project.links.primaryLabel.zh }}<ArrowUpRight />
          </a>
          <a
            class="repo-link"
            :href="project.links.repo"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="(en ? 'Open GitHub for ' : '打开 GitHub：') + project.title"
          >
            <Code2 :size="16" aria-hidden="true" />GitHub
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.section-intro {
  max-width: 720px;
  font-size: 17px;
}
.count {
  font-size: 13px;
}
.filters {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 30px 0 46px;
  color: var(--muted);
}
.filters button {
  padding: 8px 14px;
  border: 1px solid transparent;
  border-radius: 999px;
  color: var(--muted);
  font-size: 13px;
  transition:
    background-color 0.25s,
    border-color 0.25s,
    color 0.25s;
}
.filters button[aria-pressed='true'] {
  color: var(--white);
  background: #243853;
  border-color: var(--line);
}
.art {
  display: grid;
  place-items: center;
  position: relative;
  aspect-ratio: 1.58;
  border-radius: 20px;
  overflow: hidden;
  isolation: isolate;
  box-shadow: inset 0 0 0 1px var(--line);
}
.pilot {
  background: linear-gradient(140deg, #879fc0, #314867 75%, #243b5a);
}
.pilot::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: url('/images/summit.webp') center 70% / cover;
  opacity: 0.4;
  filter: saturate(0.15);
}
.screen {
  width: 86%;
  border-radius: 8px;
  border: 1px solid #cfdef35e;
  box-shadow: 0 15px 30px #01143566;
  transition: transform 0.7s var(--ease);
}
.nest-course {
  padding: 7%;
  background: radial-gradient(ellipse at 55% 5%, #6681a3 0%, #374f72 42%, #17273f 86%);
}
.nest-course::before {
  content: '';
  position: absolute;
  inset: -40%;
  background:
    repeating-linear-gradient(29deg, #cfe7ff30 0 1px, transparent 1px 8%),
    repeating-linear-gradient(-29deg, #cfe7ff30 0 1px, transparent 1px 8%);
  mask: radial-gradient(ellipse at center, #000 10%, transparent 58%);
}
.course-card {
  position: relative;
  width: min(82%, 410px);
  min-height: 67%;
  padding: clamp(17px, 3vw, 28px);
  border: 1px solid #d0e4ff90;
  border-radius: 16px;
  background: linear-gradient(140deg, #1a2e4de8, #7897bc55);
  box-shadow:
    inset 0 0 28px #c9e3ff38,
    0 22px 38px #04143370;
  color: #f3f8ff;
  transform: rotate(-3deg);
}
.course-topline,
.course-steps {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #cbe2ff;
  font-size: 12px;
  letter-spacing: 0.04em;
}
.course-topline {
  padding-bottom: 17px;
  border-bottom: 1px solid #d8eaff38;
}
.course-card strong {
  display: block;
  max-width: 12em;
  margin-top: 23px;
  font-family: var(--serif);
  font-size: clamp(22px, 3vw, 31px);
  font-weight: 420;
  line-height: 1.05;
  letter-spacing: -0.04em;
}
.course-steps {
  flex-wrap: wrap;
  margin-top: 28px;
}
.course-steps span {
  padding: 6px 8px;
  border: 1px solid #d8eaff38;
  border-radius: 6px;
}
.project-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 22px;
  color: var(--muted);
  font-size: 12px;
}
.project-meta span + span {
  padding-left: 12px;
  border-left: 1px solid var(--line);
}
.project-title {
  position: relative;
  font-size: clamp(30px, 2.7vw, 44px);
  letter-spacing: -0.045em;
  font-weight: 500;
  line-height: 1.2;
}
.project-title svg {
  width: 27px;
  height: 27px;
}
.workflow {
  display: flex;
  flex-wrap: wrap;
  gap: 7px 15px;
  margin-top: 23px;
  color: #d6e2f3;
  font-size: 13px;
}
.workflow span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.workflow i {
  color: var(--blue);
  font-size: 10px;
  font-style: normal;
  font-variant-numeric: tabular-nums;
}
.tags span {
  color: #c5d1e4;
  font-size: 13px;
  line-height: 2;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--line);
}
.project-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}
.project-actions .link {
  padding: 4px 0;
}
.repo-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  color: var(--muted);
  font-size: 13px;
}
@media (hover: hover) {
  article:hover .screen {
    transform: scale(1.045);
  }
  .repo-link:hover {
    color: white;
  }
}
@media (max-width: 620px) {
  .filters {
    margin: 25px 0 36px;
  }
  .project-meta {
    gap: 8px;
  }
  .project-meta span + span {
    padding-left: 8px;
  }
  .tags span {
    font-size: 12px;
    padding: 0 9px;
  }
  .repo-link {
    margin-left: 0;
  }
}
</style>
