import { createRouter, createWebHashHistory } from 'vue-router'
import { labNavigation, navigation, reduced, type Panel } from './content'
import App from './App.vue'
declare module 'vue-router' {
  interface RouteMeta {
    panel?: Panel
  }
}
const paths: Record<Panel, string> = {
  pilot: '/projects/pilot',
  'nest-course': '/projects/nest-course',
  json: '/lab/json',
  time: '/lab/time',
  regex: '/lab/regex',
  uuid: '/lab/uuid',
  focus: '/lab/focus',
  scenery: '/scenery',
  search: '/search',
  resources: '/resources',
}
// Hash routes keep deep links usable on static hosts with no rewrite configuration.
export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    ...navigation.map(({ id }) => ({
      name: id,
      path: id === 'home' ? '/' : '/' + id,
      component: App,
    })),
    { name: labNavigation.id, path: '/lab', component: App },
    ...Object.entries(paths).map(([name, path]) => ({
      name,
      path,
      component: App,
      meta: { panel: name as Panel },
    })),
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    if (to.meta.panel) return false
    if (saved) return { ...saved, behavior: 'instant' }
    return {
      el: '#' + String(to.name),
      behavior: reduced.matches || !from.name ? 'instant' : 'smooth',
    }
  },
})
export function showPanel(name: Panel) {
  const isOpen = !!router.currentRoute.value.meta.panel
  const state = { returnToPage: !isOpen || Boolean(history.state?.returnToPage) }
  if (isOpen) void router.replace({ name, state })
  else void router.push({ name, state })
}
export function closePanel() {
  if (history.state?.returnToPage) router.back()
  else {
    const path = router.currentRoute.value.path
    void router.replace(
      path.startsWith('/projects/')
        ? '/projects'
        : path.startsWith('/lab/')
          ? '/lab'
          : path.startsWith('/resources')
            ? '/'
            : '/',
    )
  }
}
