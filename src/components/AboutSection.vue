<script setup lang="ts">
import { ArrowUpRight, ArrowUp } from '@lucide/vue'
import { github, assets } from '../content'
import BrandLink from './BrandLink.vue'
defineProps<{ en: boolean }>()
</script>
<template>
  <section id="about" class="section" aria-labelledby="profile">
    <div class="wrap bio">
      <h2 id="profile" class="section-title">{{ en ? 'About me' : '关于我' }}</h2>
      <div>
        <p class="lead">
          {{ en ? 'I’m Murmure, a full-stack developer.' : '你好，我是 Murmure，一名全栈开发者。' }}
        </p>
        <p class="text-mist leading-8 mt-4">
          {{
            en
              ? 'I build tools and learning material for the everyday parts of writing software. Pilot brings an AI assistant, a terminal and Git into one workspace. With nest-course, I turn backend engineering into a practical path from the first request to a deployable service.'
              : '我喜欢做自己每天都会用到的工具，也把工程经验写成可以跟着实践的课程。Pilot 把 AI 对话、终端和代码审查放在一个窗口里。nest-course 则把后端学习从第一个请求一路带到可以部署的服务。'
          }}
        </p>
        <a :href="github" class="link mt-6" target="_blank" rel="noopener noreferrer"
          ><img :src="assets + 'github.svg'" width="20" height="20" alt="" />@Murmureeee
          <ArrowUpRight
        /></a>
      </div>
    </div>
    <footer
      class="wide flex flex-wrap items-center justify-between gap-4 py-8 border-t border-hairline"
    >
      <BrandLink />
      <small class="text-mist">© {{ new Date().getFullYear() }} Murmure</small>
      <RouterLink to="/" class="link">{{ en ? 'Back to top' : '回到顶部' }}<ArrowUp /></RouterLink>
    </footer>
  </section>
</template>
<style scoped>
#about {
  position: relative;
  isolation: isolate;
}
#about::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: url('/images/aurora.webp') center 62% / cover;
  mask-image: linear-gradient(transparent, #000);
  filter: grayscale(0.8);
  opacity: 0.2;
}
.bio {
  display: grid;
  grid-template-columns: 1fr 1.7fr;
  gap: 25px;
  padding-bottom: clamp(85px, 10vw, 150px);
}
.bio > div {
  max-width: 660px;
  text-wrap: pretty;
}
.lead {
  font-size: clamp(21px, 2vw, 32px);
  font-weight: 500;
  line-height: 1.55;
}
.bio a {
  font-size: 16px;
  color: white;
}
@media (max-width: 760px) {
  .bio {
    grid-template-columns: 100%;
  }
  footer small {
    order: 3;
    width: 100%;
  }
}
</style>
