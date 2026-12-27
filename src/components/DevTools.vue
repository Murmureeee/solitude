<script setup lang="ts">
import { computed, onUnmounted, shallowRef, useId, watch } from 'vue'
import { Braces, Clock3, Copy, Hash, LockKeyhole, RotateCcw } from '@lucide/vue'
import type { Tool } from '../content'

const { en, initialTool } = defineProps<{ en: boolean; initialTool: Tool }>()
const t = (zh: string, english: string) => (en ? english : zh)
const id = useId()
const active = shallowRef(initialTool)
const emit = defineEmits<{ change: [tool: Tool] }>()
watch(active, (value) => {
  if (value !== initialTool) emit('change', value)
})
const tabs = computed(
  () =>
    [
      { key: 'json', icon: Braces, label: t('JSON 格式化', 'JSON formatter') },
      { key: 'time', icon: Clock3, label: t('时间戳换算', 'Unix time') },
      { key: 'regex', icon: Braces, label: t('Regex 测试', 'Regex tester') },
      { key: 'uuid', icon: Hash, label: t('UUID 生成', 'UUID generator') },
    ] as const,
)

watch(
  () => initialTool,
  (tool) => {
    active.value = tool
  },
)
function moveTab(event: KeyboardEvent) {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
  event.preventDefault()
  const keys = tabs.value.map((tab) => tab.key)
  const current = keys.indexOf(active.value)
  if (event.key === 'Home') active.value = keys[0]!
  else if (event.key === 'End') active.value = keys.at(-1)!
  else
    active.value =
      keys[(current + (event.key === 'ArrowRight' ? 1 : -1) + keys.length) % keys.length]!
  document.getElementById(id + active.value)?.focus()
}

const json = shallowRef('')
const example = '{"name":"Solitude","projects":["Pilot","nest-course"],"id":9007199254740993}'
const jsonError = computed(() => {
  if (!json.value) return ''
  try {
    JSON.parse(json.value)
    return ''
  } catch (error) {
    const at = /line (\d+) column (\d+)/i.exec(String(error))
    return at
      ? t(
          'JSON 错误，第 ' + at[1] + ' 行第 ' + at[2] + ' 列',
          'Invalid JSON at line ' + at[1] + ', column ' + at[2],
        )
      : t('JSON 无效，请检查引号、逗号和括号', 'Invalid JSON. Check quotes, commas and brackets.')
  }
})

// Parse only to validate. Editing whitespace preserves numeric literals, escapes and key order.
function format(pretty: boolean) {
  if (jsonError.value) return
  const compact = json.value.replace(/"(?:\\.|[^"\\])*"|\s+/g, (token) => token.trim())
  let depth = 0
  const indent = () => '\n' + '  '.repeat(Math.min(depth, 128))
  json.value = pretty
    ? compact.replace(/"(?:\\.|[^"\\])*"|\{\}|\[\]|[{}[\],:]/g, (token) => {
        switch (token) {
          case '{':
          case '[':
            depth++
            return token + indent()
          case '}':
          case ']':
            depth--
            return indent() + token
          case ',':
            return ',' + indent()
          case ':':
            return ': '
          default:
            return token
        }
      })
    : compact
}

type Field = 'seconds' | 'milliseconds' | 'local' | 'utc'
function dateText(date: Date, local: boolean) {
  const offset = local ? date.getTimezoneOffset() * 60_000 : 0
  return new Date(date.getTime() - offset).toISOString().slice(0, -1).replace('T', ' ')
}

function readTime(field: Field, input: string): Date | null {
  const value = input.trim()
  if (field === 'seconds' || field === 'milliseconds') {
    const pattern = field === 'seconds' ? /^-?\d+(\.\d{1,3})?$/ : /^-?\d+$/
    if (!pattern.test(value)) return null
    const ms = field === 'seconds' ? Math.round(Number(value) * 1000) : Number(value)
    const date = new Date(ms)
    return date.getUTCFullYear() >= 1 && date.getUTCFullYear() <= 9999 ? date : null
  }
  const local = field === 'local'
  const text = (local ? value : value.replace(/Z$/, '')).replace('T', ' ')
  if (!/^\d{4}-\d\d-\d\d \d\d:\d\d(:\d\d(\.\d{1,3})?)?$/.test(text)) return null
  const date = new Date(text.replace(' ', 'T') + (local ? '' : 'Z'))
  // Check the round trip to reject impossible days and skipped local times.
  return Number.isFinite(date.getTime()) && dateText(date, local).startsWith(text) ? date : null
}

function useTimeConverter() {
  const current = () => ({ key: 'milliseconds' as Field, value: String(Date.now()) })
  const input = shallowRef(current())
  const date = computed(() => readTime(input.value.key, input.value.value))
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const fields = computed(() => {
    const instant = date.value
    const row = (key: Field, label: string, value: string) => ({
      key,
      label,
      value: input.value.key === key ? input.value.value : value,
    })
    return [
      row('seconds', t('Unix 秒', 'Unix seconds'), instant ? String(instant.getTime() / 1000) : ''),
      row(
        'milliseconds',
        t('Unix 毫秒', 'Unix milliseconds'),
        instant ? String(instant.getTime()) : '',
      ),
      row(
        'local',
        t('本地时间', 'Local time') + ' · ' + zone,
        instant ? dateText(instant, true) : '',
      ),
      row('utc', 'UTC', instant ? dateText(instant, false) : ''),
    ]
  })
  function change(key: Field, event: Event) {
    input.value = { key, value: (event.target as HTMLInputElement).value }
  }
  const invalid = computed(() => (input.value.value && !date.value ? input.value.key : null))
  return {
    fields,
    invalid,
    change,
    now: () => {
      input.value = current()
    },
  }
}
const { fields, invalid, change, now } = useTimeConverter()

const regexPattern = shallowRef('')
const regexFlags = shallowRef('g')
const regexSample = shallowRef('Plan, review, verify. Review the diff, then verify the result.')
const regexError = computed(() => {
  if (!regexPattern.value) return ''
  try {
    new RegExp(regexPattern.value, regexFlags.value)
    return ''
  } catch {
    return t('表达式或 flags 无效', 'Invalid expression or flags')
  }
})
const regexMatches = computed(() => {
  if (!regexPattern.value || regexError.value || !regexSample.value) return []
  try {
    const flags = regexFlags.value.includes('g') ? regexFlags.value : regexFlags.value + 'g'
    return [...regexSample.value.matchAll(new RegExp(regexPattern.value, flags))]
      .slice(0, 100)
      .map((match) => ({ value: match[0], index: match.index ?? 0 }))
  } catch {
    return []
  }
})

const uuid = shallowRef('')
function generateUuid() {
  if (crypto.randomUUID) {
    uuid.value = crypto.randomUUID()
    return
  }
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  bytes[6] = (bytes[6]! & 0x0f) | 0x40
  bytes[8] = (bytes[8]! & 0x3f) | 0x80
  uuid.value = [...bytes]
    .map(
      (byte, index) =>
        (index === 4 || index === 6 || index === 8 || index === 10 ? '-' : '') +
        byte.toString(16).padStart(2, '0'),
    )
    .join('')
}

function useClipboard() {
  const feedback = shallowRef('')
  let timeout: number | undefined
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      feedback.value = t('已复制', 'Copied')
    } catch {
      feedback.value = t(
        '无法访问剪贴板，请手动复制',
        'Clipboard unavailable. Select the text to copy.',
      )
    }
    window.clearTimeout(timeout)
    timeout = window.setTimeout(() => {
      feedback.value = ''
    }, 2200)
  }
  onUnmounted(() => window.clearTimeout(timeout))
  return { feedback, copy }
}
const { feedback, copy } = useClipboard()
</script>

<template>
  <div class="tools">
    <div
      class="tabs"
      role="tablist"
      :aria-label="t('开发工具', 'Developer tools')"
      @keydown="moveTab"
    >
      <button
        v-for="tab in tabs"
        :id="id + tab.key"
        :key="tab.key"
        type="button"
        class="tab"
        role="tab"
        :aria-controls="id + '-panel'"
        :aria-selected="active === tab.key"
        :tabindex="active === tab.key ? 0 : -1"
        @click="active = tab.key"
      >
        <component :is="tab.icon" :size="16" aria-hidden="true" />{{ tab.label }}
      </button>
    </div>
    <div :id="id + '-panel'" role="tabpanel" :aria-labelledby="id + active">
      <template v-if="active === 'json'">
        <div class="row">
          <label :for="id + '-editor'">JSON</label>
          <button v-if="!json" type="button" class="link" @click="json = example">
            {{ t('填入示例', 'Load example') }}
          </button>
          <button v-else type="button" class="link" @click="json = ''">
            {{ t('清空', 'Clear') }}
          </button>
        </div>
        <textarea
          :id="id + '-editor'"
          v-model="json"
          class="editor"
          spellcheck="false"
          autocapitalize="off"
          autocomplete="off"
          :aria-invalid="!!jsonError"
          :aria-describedby="id + '-status'"
          :placeholder="t('在这里粘贴 JSON…', 'Paste JSON here…')"
          @keydown.ctrl.enter.prevent="format(true)"
        />
        <div :id="id + '-status'" class="status" :class="{ error: jsonError }" role="status">
          {{ jsonError || (json ? t('JSON 格式正确', 'Valid JSON') : '') }}
        </div>
        <div class="actions">
          <button
            class="action primary"
            type="button"
            :disabled="!json || !!jsonError"
            @click="format(true)"
          >
            {{ t('格式化', 'Format') }}
          </button>
          <button
            class="action"
            type="button"
            :disabled="!json || !!jsonError"
            @click="format(false)"
          >
            {{ t('压缩', 'Minify') }}
          </button>
          <button class="action" type="button" :disabled="!json" @click="copy(json)">
            <Copy :size="15" aria-hidden="true" />{{ t('复制', 'Copy') }}
          </button>
        </div>
      </template>
      <template v-else-if="active === 'time'">
        <div class="row">
          <span>{{ t('编辑任意一项即可换算', 'Edit any value to convert') }}</span>
          <button class="link" type="button" @click="now">
            <RotateCcw :size="14" aria-hidden="true" />{{ t('当前时间', 'Now') }}
          </button>
        </div>
        <div class="fields">
          <div v-for="field in fields" :key="field.key" class="field">
            <label :for="id + field.key">{{ field.label }}</label>
            <div class="control">
              <input
                :id="id + field.key"
                type="text"
                class="value"
                spellcheck="false"
                autocomplete="off"
                :aria-invalid="invalid === field.key"
                :value="field.value"
                @input="change(field.key, $event)"
              />
              <button
                class="copy"
                type="button"
                :aria-label="t('复制 ', 'Copy ') + field.label"
                :disabled="!!invalid || !field.value"
                @click="copy(field.value)"
              >
                <Copy :size="15" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <div class="status" :class="{ error: invalid }" role="status">
          {{
            invalid === 'milliseconds'
              ? t('请输入整数毫秒', 'Enter whole milliseconds')
              : invalid === 'seconds'
                ? t('秒数最多保留三位小数', 'Use seconds with up to three decimal places')
                : invalid
                  ? t('请输入有效日期，格式为 ', 'Enter a valid date in ') + 'YYYY-MM-DD HH:mm:ss'
                  : ''
          }}
        </div>
      </template>
      <template v-else-if="active === 'regex'">
        <div class="row">
          <label :for="id + '-pattern'">{{ t('表达式', 'Pattern') }}</label>
          <span>{{ t('仅在当前浏览器中运行', 'Runs only in this browser') }}</span>
        </div>
        <div class="regex-fields">
          <input
            :id="id + '-pattern'"
            v-model="regexPattern"
            class="value editor-input"
            :placeholder="t('例如 \\bPilot\\b', 'e.g. \\bPilot\\b')"
            spellcheck="false"
          />
          <input
            v-model="regexFlags"
            class="value flags"
            aria-label="Regex flags"
            placeholder="g"
            spellcheck="false"
          />
        </div>
        <label class="field sample-field" :for="id + '-sample'">{{
          t('测试文本', 'Sample text')
        }}</label>
        <textarea
          :id="id + '-sample'"
          v-model="regexSample"
          class="editor sample"
          spellcheck="false"
        />
        <div class="status" :class="{ error: regexError }" role="status">
          {{
            regexError ||
            (regexPattern
              ? t(regexMatches.length + ' 个匹配', regexMatches.length + ' matches')
              : '')
          }}
        </div>
        <div v-if="regexMatches.length" class="matches">
          <span v-for="match in regexMatches" :key="match.index + '-' + match.value">
            {{ match.value }} · {{ match.index }}
          </span>
        </div>
      </template>
      <template v-else>
        <div class="row">
          <span>{{ t('生成一个本地 UUID v4', 'Generate a local UUID v4') }}</span>
          <button class="link" type="button" @click="generateUuid">
            <RotateCcw :size="14" aria-hidden="true" />{{ t('重新生成', 'Generate') }}
          </button>
        </div>
        <div class="uuid-result">
          <code>{{ uuid || t('点击生成', 'Click generate') }}</code>
          <button
            class="copy"
            type="button"
            :disabled="!uuid"
            :aria-label="t('复制 UUID', 'Copy UUID')"
            @click="copy(uuid)"
          >
            <Copy :size="15" aria-hidden="true" />
          </button>
        </div>
        <p class="status">
          {{ t('随机值只在当前浏览器中生成，不会上传。', 'Generated locally and never uploaded.') }}
        </p>
      </template>
    </div>
    <div class="privacy" role="status">
      <LockKeyhole v-if="!feedback" :size="13" aria-hidden="true" />
      {{ feedback || t('数据仅在当前浏览器中处理', 'Processed locally in your browser') }}
    </div>
  </div>
</template>

<style scoped>
.tools {
  --muted: #adbbd2;
  --accent: #9fc8ff;
  --line: rgb(180 207 255 / 16%);
  color: #f6f8ff;
  font-size: 14px;
  line-height: 1.5;
  container-type: inline-size;
}
.tabs,
.tab,
.row,
.actions,
.action,
.link,
.copy,
.privacy,
.control {
  display: flex;
  align-items: center;
  gap: 8px;
}
.tabs {
  gap: 24px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 14px;
}
.tab {
  position: relative;
  color: var(--muted);
  padding: 12px 0;
  font-weight: 500;
}
.tab[aria-selected='true'],
.link,
.status {
  color: var(--accent);
}
.tab[aria-selected='true']::after {
  content: '';
  position: absolute;
  inset: auto 0 -1px;
  height: 2px;
  background: var(--accent);
}
.row {
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.row,
.field {
  color: var(--muted);
  font-size: 13px;
}
.link {
  min-height: 34px;
}
.editor,
.control {
  width: 100%;
  background: #071224;
  border-radius: 10px;
  border: 1px solid var(--line);
}
.editor,
.value {
  color: #f6f8ff;
  font:
    14px/1.65 ui-monospace,
    'Cascadia Code',
    Consolas,
    monospace;
  caret-color: var(--accent);
}
.editor {
  display: block;
  padding: 14px;
  min-height: 130px;
  height: clamp(160px, 29dvh, 300px);
  resize: vertical;
}
.editor::placeholder {
  color: #899ab6;
}
.status {
  min-height: 32px;
  padding-block: 6px;
  font-size: 12px;
}
.error {
  color: #ffb9b4;
}
.actions {
  flex-wrap: wrap;
}
.action,
.copy {
  justify-content: center;
  min-height: 38px;
  border-radius: 8px;
}
.action {
  background: #ffffff12;
  padding: 0 16px;
  font-weight: 500;
}
.action:last-child {
  margin-left: auto;
}
.primary {
  background: var(--accent);
  color: #081428;
}
.fields {
  display: grid;
  gap: 18px 14px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.regex-fields {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 72px;
  gap: 8px;
  margin-bottom: 14px;
}
.editor-input,
.flags,
.uuid-result {
  min-height: 44px;
  padding: 8px 11px;
  background: #071224;
  border: 1px solid var(--line);
  border-radius: 10px;
}
.editor-input,
.flags {
  width: 100%;
}
.sample-field {
  display: block;
  margin-bottom: 7px;
}
.sample {
  min-height: 100px;
  height: 150px;
}
.matches {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 6px;
}
.matches span {
  padding: 5px 8px;
  border: 1px solid var(--line);
  border-radius: 6px;
  color: #d8e7fb;
  font:
    12px ui-monospace,
    'Cascadia Code',
    Consolas,
    monospace;
}
.uuid-result {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.uuid-result code {
  overflow: hidden;
  color: #d8e7fb;
  font:
    14px ui-monospace,
    'Cascadia Code',
    Consolas,
    monospace;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.field {
  display: flex;
  flex-direction: column;
  justify-content: end;
  gap: 7px;
  min-width: 0;
}
.control {
  gap: 0;
  padding: 3px;
}
.value {
  background: transparent;
  border: 0;
  min-width: 0;
  flex: 1;
  padding: 6px 8px;
}
.copy {
  color: var(--muted);
  width: 36px;
}
.privacy {
  margin-top: 16px;
  color: var(--muted);
  font-size: 12px;
}
.tools button {
  cursor: pointer;
}
.tools button:disabled {
  opacity: 0.48;
  cursor: default;
}
.tools button:enabled:hover {
  filter: brightness(1.2);
}
.copy:enabled:hover {
  background: #ffffff12;
}
@container (max-width: 565px) {
  .fields {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
}
@container (max-width: 325px) {
  .tabs {
    gap: 14px;
  }
  .tab,
  .action,
  .value {
    font-size: 13px;
  }
  .tab,
  .action {
    gap: 5px;
  }
  .action {
    padding-inline: 9px;
  }
  .value {
    padding-inline: 3px;
  }
}
</style>
