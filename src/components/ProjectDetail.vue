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

  <div class="detail-meta">
    <span>{{ item.year }}</span>
    <span>{{ en ? item.status.en : item.status.zh }}</span>
    <span>{{ en ? item.role.en : item.role.zh }}</span>
  </div>

  <div v-if="project === 'pilot'" class="relative proof">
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

  <div v-else class="course-outline proof">
    <div class="course-heading"><BookOpen :size="20" /><span>WorkHub</span></div>
    <strong>{{
      en ? 'A practical path from the first request to delivery' : '从第一个请求走到交付的实战路径'
    }}</strong>
    <div class="course-progress">
      <div
        v-for="(step, index) in en ? item.workflow.en : item.workflow.zh"
        :key="step"
        class="course-step"
      >
        <span>{{ String(index + 1).padStart(2, '0') }}</span>{{ step }}
      </div>
    </div>
  </div>

  <section class="story">
    <h3>{{ en ? 'What it solves' : '它解决什么问题' }}</h3>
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

    <h3 class="mt-7">{{ en ? 'Workflow' : '工作流程' }}</h3>
    <ol class="steps">
      <li v-for="(step, index) in en ? item.workflow.en : item.workflow.zh" :key="step">
        <span>{{ String(index + 1).padStart(2, '0') }}</span>{{ step }}
      </li>
    </ol>

    <template v-if="project === 'pilot'">
      <h3 class="mt-7">{{ en ? 'Evidence' : '可验证的部分' }}</h3>
      <p class="text-mist leading-7">
        {{
          en
            ? 'The interface puts the conversation, terminal and Git review in one place. The screenshot theme switch and release link make the product easy to inspect before installing it.'
            : '界面把对话、终端和 Git 审查放在一个窗口里。截图明暗切换和发布页入口，让用户可以先了解产品，再决定是否安装。'
        }}
      </p>
    </template>
    <template v-else>
      <h3 class="mt-7">{{ en ? 'Course scope' : '课程范围' }}</h3>
      <p class="text-mist leading-7">
        {{
          en
            ? 'The main path covers NestJS foundations, dependency injection, databases, multi-tenancy, authentication, reliability and deployment. The repository also includes tests, experiments and an optional CLI track.'
            : '主线覆盖 NestJS 基础、依赖注入、数据库、多租户、认证、可靠性和部署。仓库还包含测试、独立实验，以及可选的脚手架 CLI 课程。'
        }}
      </p>
    </template>
  </section>

  <div class="flex gap-3 flex-wrap mt-7">
    <a class="pill light" :href="item.links.primary" target="_blank" rel="noopener noreferrer">
      <Download v-if="project === 'pilot'" /><ArrowUpRight v-else />
      {{ en ? item.links.primaryLabel.en : item.links.primaryLabel.zh }}
    </a>
    <a class="pill" :href="item.links.repo" target="_blank" rel="noopener noreferrer">
      <Code2 />GitHub<ArrowUpRight />
    </a>
  </div>
</template>

<style scoped>
.detail-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
  color: var(--muted);
  font-size: 12px;
}
.detail-meta span + span {
  padding-left: 12px;
  border-left: 1px solid var(--line);
}
.proof {
  overflow: hidden;
  border-radius: 14px;
}
.course-outline {
  padding: clamp(24px, 5vw, 42px);
  border: 1px solid var(--line);
  background: linear-gradient(140deg, #172c4b, #0d182a);
}
.course-heading {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--blue);
  font-size: 14px;
}
.course-outline strong {
  display: block;
  max-width: 16em;
  margin-top: 24px;
  font-family: var(--serif);
  font-size: clamp(26px, 4vw, 42px);
  font-weight: 420;
  line-height: 1.02;
  letter-spacing: -0.04em;
}
.course-progress {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin-top: 31px;
}
.course-step {
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  color: #d9e7fa;
  font-size: 13px;
}
.course-step span {
  display: block;
  margin-bottom: 8px;
  color: var(--blue);
  font-size: 10px;
}
.story h3 {
  margin-bottom: 10px;
  font-size: 17px;
  font-weight: 550;
}
.steps {
  display: grid;
  gap: 8px;
  margin-top: 15px;
}
.steps li {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 11px 13px;
  border: 1px solid var(--line);
  border-radius: 8px;
  color: #d9e7fa;
  font-size: 14px;
}
.steps span {
  color: var(--blue);
  font-size: 10px;
  font-variant-numeric: tabular-nums;
}
@media (max-width: 520px) {
  .detail-meta {
    gap: 8px;
  }
  .detail-meta span + span {
    padding-left: 8px;
  }
  .course-progress {
    grid-template-columns: 1fr;
  }
}
</style>
