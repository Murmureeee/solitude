import { createApp, h } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/newsreader/standard.css'
import './style.css'
import { createPinia } from 'pinia'
import { RouterView } from 'vue-router'
import { router } from './router'

gsap.registerPlugin(ScrollTrigger)
const app = createApp({ render: () => h(RouterView) })
app.use(createPinia()).use(router)
void router.isReady().then(() => app.mount('#app'))
