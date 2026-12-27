<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { ArrowUpRight, BookOpen, Code2, Download, Maximize2, Moon, Sun } from '@lucide/vue'
import { assets, projects, type Project } from '../content'

const { en, project } = defineProps<{ en: boolean; project: Project }>()
const light = shallowRef(false)
const item = computed(() => projects.find((entry) => entry.id === project)!)
const image = computed(
  () => assets + 'pilot-workbench-' + (light.value ? 'light' : 'dark') + '.webp',
)
</script>

<template>
  <p class="text-mist leading-7 mb-5">{{ en ? item.en : item.zh }}</p>

  <div class="mb-6 flex flex-wrap gap-3 text-xs text-mist max-[520px]:gap-2">
    <span
      class="border-l border-hairline pl-3 first:border-l-0 first:pl-0 max-[520px]:pl-2 max-[520px]:first:pl-0"
      >{{ item.year }}</span
    >
    <span
      class="border-l border-hairline pl-3 first:border-l-0 first:pl-0 max-[520px]:pl-2 max-[520px]:first:pl-0"
      >{{ en ? item.status.en : item.status.zh }}</span
    >
    <span
      class="border-l border-hairline pl-3 first:border-l-0 first:pl-0 max-[520px]:pl-2 max-[520px]:first:pl-0"
      >{{ en ? item.role.en : item.role.zh }}</span
    >
  </div>

  <div v-if="project === 'pilot'" class="relative overflow-hidden rounded-[14px]">
    <img
      class="rounded-xl w-full border border-hairline"
      :src="image"
      width="804"
      height="510"
      decoding="async"
      :alt="en ? 'Pilot workbench showing a session and Git diff' : 'Pilot 会话与代码差异审查界面'"
    />
    <div class="absolute right-3 bottom-3 flex gap-2">
      <button
        class="round"
        :aria-label="en ? 'Switch screenshot theme' : '切换截图明暗'"
        :aria-pressed="light"
        @click="light = !light"
      >
        <Moon v-if="light" /><Sun v-else />
      </button>
      <a
        class="round"
        :href="image"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="en ? 'Open screenshot' : '打开原图'"
      >
        <Maximize2 />
      </a>
    </div>
  </div>

  <div
    v-else
    class="overflow-hidden rounded-[14px] border border-hairline bg-[linear-gradient(140deg,#172c4b,#0d182a)] p-[clamp(24px,5vw,42px)]"
  >
    <div class="flex items-center gap-2.25 text-sm text-ice">
      <BookOpen :size="20" /><span>WorkHub</span>
    </div>
    <strong
      class="mt-6 block max-w-[16em] font-(family-name:--serif) text-[clamp(26px,4vw,42px)] font-[420] leading-[1.02] tracking-[-0.04em]"
      >{{
        en
          ? 'A practical path from the first request to delivery'
          : '从第一个请求走到交付的实战路径'
      }}</strong
    >
    <div class="mt-7.75 grid grid-cols-2 gap-2 max-[520px]:grid-cols-1">
      <div
        v-for="(step, index) in en ? item.workflow.en : item.workflow.zh"
        :key="step"
        class="rounded-lg border border-hairline p-3 text-[13px] text-[#d9e7fa]"
      >
        <span class="mb-2 block text-[10px] text-ice">{{ String(index + 1).padStart(2, '0') }}</span
        >{{ step }}
      </div>
    </div>
  </div>

  <section class="story">
    <h3 class="mb-2.5 text-[17px] font-[550]">{{ en ? 'What it solves' : '它解决什么问题' }}</h3>
    <p class="text-mist leading-7">
      {{
        project === 'pilot'
          ? en
            ? 'Pilot keeps the plan, the diff and the verification loop in one desktop workspace, so a coding session can be resumed with its drafts and tool history intact.'
            : 'Pilot 把计划、代码差异和验证循环放进同一个桌面工作台，让一次编码会话可以带着草稿和工具记录继续进行。'
          : en
            ? 'nest-course gives self-learners a complete backend path. Each chapter starts from a real HTTP request and continues through data modeling, access control, tests and delivery.'
            : 'nest-course 为自学者提供完整的后端学习路径。每一课从真实 HTTP 请求开始，逐步进入数据建模、访问控制、测试和交付。'
      }}
    </p>

    <h3 class="mt-7 mb-2.5 text-[17px] font-[550]">{{ en ? 'Workflow' : '工作流程' }}</h3>
    <ol class="mt-3.75 grid gap-2">
      <li
        v-for="(step, index) in en ? item.workflow.en : item.workflow.zh"
        :key="step"
        class="flex items-center gap-2.75 rounded-lg border border-hairline px-3.25 py-2.75 text-sm text-[#d9e7fa]"
      >
        <span class="text-[10px] tabular-nums text-ice">{{
          String(index + 1).padStart(2, '0')
        }}</span
        >{{ step }}
      </li>
    </ol>

    <template v-if="project === 'pilot'">
      <h3 class="mt-7 mb-2.5 text-[17px] font-[550]">{{ en ? 'Evidence' : '可验证的部分' }}</h3>
      <p class="text-mist leading-7">
        {{
          en
            ? 'The interface puts the conversation, terminal and Git review in one place. The screenshot theme switch and release link make the product easy to inspect before installing it.'
            : '界面把对话、终端和 Git 审查放在一个窗口里。截图明暗切换和发布页入口，让用户可以先了解产品，再决定是否安装。'
        }}
      </p>
    </template>
    <template v-else>
      <h3 class="mt-7 mb-2.5 text-[17px] font-[550]">{{ en ? 'Course scope' : '课程范围' }}</h3>
      <p class="text-mist leading-7">
        {{
          en
            ? 'The main path covers NestJS foundations, dependency injection, databases, multi-tenancy, authentication, reliability and deployment. The repository also includes tests, experiments and an optional CLI track.'
            : '主线覆盖 NestJS 基础、依赖注入、数据库、多租户、认证、可靠性和部署。仓库还包含测试、独立实验，以及可选的脚手架 CLI 课程。'
        }}
      </p>
    </template>
  </section>

  <div class="mt-7 flex flex-wrap gap-3">
    <a class="pill light" :href="item.links.primary" target="_blank" rel="noopener noreferrer">
      <Download v-if="project === 'pilot'" /><ArrowUpRight v-else />
      {{ en ? item.links.primaryLabel.en : item.links.primaryLabel.zh }}
    </a>
    <a class="pill" :href="item.links.repo" target="_blank" rel="noopener noreferrer">
      <Code2 />GitHub<ArrowUpRight />
    </a>
  </div>
</template>
