<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { github, assets } from '../content'
import BrandLink from './BrandLink.vue'
defineProps<{ en: boolean }>()
</script>
<template>
  <section id="about" class="section relative isolate" aria-labelledby="profile">
    <div
      class="wrap grid grid-cols-[1fr_1.7fr] gap-6.25 pb-[clamp(85px,10vw,150px)] max-[760px]:grid-cols-1"
    >
      <h2 id="profile" class="section-title">{{ en ? 'About me' : '关于我' }}</h2>
      <div class="max-w-165 text-pretty">
        <p class="text-[clamp(21px,2vw,32px)] font-medium leading-[1.55]">
          {{ en ? 'I’m Murmure, a full-stack developer.' : '你好，我是 Murmure，一名全栈开发者。' }}
        </p>
        <p class="text-mist leading-8 mt-4">
          {{
            en
              ? 'I build tools and learning material for the everyday parts of writing software. Pilot brings an AI assistant, a terminal and Git into one workspace. With nest-course, I turn backend engineering into a practical path from the first request to a deployable service.'
              : '我喜欢做自己每天都会用到的工具，也把工程经验写成可以跟着实践的课程。Pilot 把 AI 对话、终端和代码审查放在一个窗口里。nest-course 则把后端学习从第一个请求一路带到可以部署的服务。'
          }}
        </p>
        <a
          :href="github"
          class="link mt-6 text-base text-white"
          target="_blank"
          rel="noopener noreferrer"
          ><img :src="assets + 'github.svg'" width="20" height="20" alt="" />@Murmureeee
          <ArrowUpRight
        /></a>
      </div>
    </div>
    <footer
      class="wide flex flex-wrap items-center justify-between gap-4 py-8 border-t border-hairline"
    >
      <BrandLink />
      <small class="text-mist max-[760px]:order-3 max-[760px]:w-full"
        >© {{ new Date().getFullYear() }} Murmure</small
      >
    </footer>
  </section>
</template>
