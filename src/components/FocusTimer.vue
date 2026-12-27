<script setup lang="ts">
import { Check, Pause, Play, RotateCcw } from '@lucide/vue'
import { computed, onMounted, onUnmounted, shallowRef, watch } from 'vue'

const { en, visible } = defineProps<{ en: boolean; visible: boolean }>()
const emit = defineEmits<{ tick: [time: string]; complete: [] }>()

const presets = [15, 25, 45, 60]
const storageKey = 'solitude.focus'

interface Session {
  minutes: number
  endAt: number
  pausedMs: number
}

function useCountdown() {
  const session = shallowRef<Session>({ minutes: 25, endAt: 0, pausedMs: 0 })
  const now = shallowRef(Date.now())
  const minutes = computed(() => session.value.minutes)
  const duration = computed(() => minutes.value * 60_000)
  const seconds = computed(() => {
    const { endAt, pausedMs } = session.value
    const left = endAt ? Math.max(0, endAt - now.value) : pausedMs || duration.value
    return Math.ceil(Math.min(left, duration.value) / 1000)
  })
  const state = computed(() => {
    if (seconds.value === 0) return 'done'
    if (session.value.endAt) return 'running'
    return session.value.pausedMs ? 'paused' : 'idle'
  })

  // Recalculate from the deadline after sleep or tab throttling.
  let timeout: number | undefined
  function sync() {
    window.clearTimeout(timeout)
    now.value = Date.now()
    const left = session.value.endAt - now.value
    if (left > 0) timeout = window.setTimeout(sync, left % 1000 || 1000)
  }

  function restore(event?: StorageEvent) {
    if (event && event.key !== storageKey) return
    try {
      const raw = localStorage.getItem(storageKey)
      if (!raw) return
      const saved: Session = JSON.parse(raw)
      if (!presets.includes(saved.minutes)) return
      const max = saved.minutes * 60_000
      if (!Number.isSafeInteger(saved.endAt) || saved.endAt < 0 || saved.endAt > Date.now() + max)
        return
      if (!Number.isSafeInteger(saved.pausedMs) || saved.pausedMs < 0 || saved.pausedMs > max)
        return
      session.value = saved
      sync()
    } catch {
      // The timer also works as a memory-only session.
    }
  }

  function update(next: Session) {
    session.value = next
    sync()
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      // Storage may be disabled or full.
    }
  }

  function reset(value = minutes.value) {
    update({ minutes: value, endAt: 0, pausedMs: 0 })
  }

  function toggle() {
    const { endAt, pausedMs } = session.value
    if (state.value === 'running') {
      const left = endAt - Date.now()
      if (left <= 0) return sync()
      update({ minutes: minutes.value, endAt: 0, pausedMs: Math.min(left, duration.value) })
    } else {
      update({
        minutes: minutes.value,
        endAt: Date.now() + (pausedMs || duration.value),
        pausedMs: 0,
      })
    }
  }

  onMounted(() => {
    restore()
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('storage', restore)
  })
  onUnmounted(() => {
    window.clearTimeout(timeout)
    document.removeEventListener('visibilitychange', sync)
    window.removeEventListener('storage', restore)
  })

  return { minutes, seconds, state, reset, toggle }
}

const { minutes, seconds, state, reset, toggle } = useCountdown()
watch(state, (value, previous) => {
  if (value === 'done' && previous === 'running') emit('complete')
})
const display = computed(() => {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(Math.floor(seconds.value / 60))}:${pad(seconds.value % 60)}`
})
const action = computed(() => {
  if (state.value === 'running') return en ? 'Pause' : '暂停'
  if (state.value === 'paused') return en ? 'Resume' : '继续专注'
  if (state.value === 'done') return en ? 'Start again' : '再来一轮'
  return en ? 'Start focus' : '开始专注'
})
const status = computed(() => {
  if (state.value === 'done') return en ? 'Session complete' : '专注完成'
  if (state.value === 'paused') return en ? 'Paused' : '已暂停'
  return en ? 'Focusing' : '专注中'
})
const activeTime = computed(() =>
  state.value === 'running' || state.value === 'paused' ? display.value : '',
)
watch(activeTime, (value) => emit('tick', value), { immediate: true })
</script>

<template>
  <section v-show="visible" class="focus-timer" :aria-label="en ? 'Focus timer' : '专注计时器'">
    <div
      v-if="state === 'idle'"
      class="glass presets"
      role="group"
      :aria-label="en ? 'Duration' : '专注时长'"
    >
      <button
        v-for="value in presets"
        :key="value"
        type="button"
        class="preset"
        :aria-pressed="minutes === value"
        @click="reset(value)"
      >
        {{ value }} {{ en ? 'min' : '分' }}
      </button>
    </div>
    <div v-else class="glass session" role="status">
      <Check v-if="state === 'done'" :size="16" aria-hidden="true" />
      {{ status }}
      <span class="duration">{{ minutes }} {{ en ? 'min' : '分钟' }}</span>
    </div>

    <div class="digits" role="timer">{{ display }}</div>

    <div class="actions">
      <button class="glass action" type="button" @click="toggle">
        <Pause v-if="state === 'running'" :size="15" fill="currentColor" aria-hidden="true" />
        <Play v-else :size="15" fill="currentColor" aria-hidden="true" />
        {{ action }}
      </button>
      <button
        v-if="state !== 'idle'"
        type="button"
        class="glass reset"
        :aria-label="en ? 'Reset timer' : '重置计时器'"
        :title="en ? 'Reset timer' : '重置计时器'"
        @click="reset()"
      >
        <RotateCcw :size="17" aria-hidden="true" />
      </button>
    </div>
  </section>
</template>

<style scoped>
.focus-timer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(18px, 4svh, 44px);
  color: white;
  font:
    500 14px/1 'DM Sans Variable',
    system-ui,
    sans-serif;
  user-select: none;
}

.digits {
  font-size: min(30vw, 25svh, 14rem);
  font-weight: 220;
  font-variant-numeric: tabular-nums;
  line-height: 0.92;
  letter-spacing: -0.065em;
  padding-right: 0.065em;
  text-shadow: 0 3px 36px #0a1e3538;
}

.glass,
.actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.glass {
  border: 1px solid #ffffff42;
  border-radius: 99px;
  background: #0e192e42;
  backdrop-filter: blur(18px);
  box-shadow:
    inset 0 1px 1px #ffffff0d,
    0 4px 16px #0814290d;
}

.presets,
.session {
  height: 44px;
  font-size: 13px;
}

.presets {
  padding: 4px;
  gap: 0;
}

.preset,
.action,
.reset {
  cursor: pointer;
  color: inherit;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.preset {
  width: clamp(61px, 18vw, 72px);
  height: 100%;
  padding: 0;
  border-radius: 99px;
}

.preset[aria-pressed='true'] {
  background: #fffffff2;
  color: #19212c;
}

.session {
  padding: 0 18px;
}

.duration {
  padding-left: 10px;
  border-left: 1px solid #ffffff55;
}

.action,
.reset {
  height: 48px;
}

.action {
  min-width: 138px;
  padding: 0 26px;
  background: #ffffffeb;
  color: #182335;
}

.reset {
  width: 48px;
  padding: 0;
}

@media (hover: hover) {
  .preset[aria-pressed='false']:hover,
  .reset:hover {
    background: #ffffff2b;
  }
  .action:hover {
    background: white;
  }
}

@media (max-height: 500px) {
  .focus-timer {
    gap: 10px;
  }
  .digits {
    font-size: min(25vw, 20svh);
  }
  .presets,
  .session,
  .action,
  .reset {
    height: 40px;
  }
  .reset {
    width: 40px;
  }
}
</style>
