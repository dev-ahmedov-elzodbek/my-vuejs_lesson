<template>
  <div
    class="card"
    :class="{ done: isDone(day), open: isOpen }"
    :style="{ animationDelay: delay + 's' }"
  >
    <!-- ── ROW ── -->
    <div class="row" @click="isOpen = !isOpen">
      <span class="num">KUN {{ String(day).padStart(2,'0') }}</span>

      <button class="chk" @click.stop="onCheck" title="Bajarildi">✓</button>

      <span class="ttl">{{ title }}</span>

      <span class="tag" :style="tagStyle">{{ tag }}</span>

      <span class="chev">▶</span>
    </div>

    <!-- ── BODY ── -->
    <div class="body">
      <div class="body-inner">

        <!-- Mavzu haqida qisqa tushuntirish -->
        <p class="desc">{{ description }}</p>

        <!-- Mavzular -->
        <div class="sec-title">📚 O'rganiladigan mavzular</div>
        <div class="chips">
          <span v-for="t in topics" :key="t" class="chip">{{ t }}</span>
        </div>

        <!-- Loyiha -->
        <div class="sec-title">🛠 Kichik loyiha</div>
        <div class="proj">
          <div class="proj-name">{{ project }}</div>
          <div class="proj-note">{{ note }}</div>
        </div>

        <!-- Kod misoli -->
        <div class="sec-title">💻 Kod misoli</div>
        <div class="code-wrap">
          <button class="copy-btn" @click.stop="nusxa">
            {{ nusxalandi ? '✅ Nusxalandi!' : '📋 Nusxa' }}
          </button>
          <pre class="code"><code>{{ code }}</code></pre>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useProgress }  from '../composables/useProgress.js'
import { useConfetti }  from '../composables/useConfetti.js'
import { TAG_COLORS }   from '../data/curriculum.js'

const props = defineProps({
  day: Number, title: String, tag: String,
  topics: Array, project: String, note: String,
  description: String, code: String,
  delay: { type: Number, default: 0 }
})

const { isDone, toggle } = useProgress()
const { burst }          = useConfetti()
const isOpen             = ref(false)
const nusxalandi         = ref(false)

const tagStyle = computed(() => {
  const c = TAG_COLORS[props.tag] || TAG_COLORS['Kirish']
  return { color: c.color, background: c.bg, border: `1px solid ${c.border}` }
})

function onCheck(e) {
  const justDone = toggle(props.day)
  if (justDone) {
    const r = e.currentTarget.getBoundingClientRect()
    burst(r.left + r.width / 2, r.top)
  }
}

function nusxa() {
  navigator.clipboard.writeText(props.code).then(() => {
    nusxalandi.value = true
    setTimeout(() => nusxalandi.value = false, 2000)
  })
}
</script>

<style scoped>
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  margin-bottom: 8px;
  overflow: hidden;
  transition: border-color .2s, transform .15s;
  animation: cardIn .35s ease both;
}
.card:hover  { border-color: var(--border2); transform: translateX(2px); }
.card.done   { background: var(--done-bg); border-color: var(--done-border); }
.card.done:hover { border-color: var(--done-green); }
.card.open   { border-color: rgba(66,184,131,.4); }

@keyframes cardIn {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ROW */
.row {
  display: flex; align-items: center; gap: 13px;
  padding: 14px 18px; cursor: pointer; user-select: none;
}
.num {
  font-family: 'DM Mono', monospace; font-size: 0.62rem;
  color: var(--text3); background: var(--surface2); border: 1px solid var(--border);
  border-radius: 6px; padding: 3px 8px; min-width: 50px; text-align: center;
  flex-shrink: 0; transition: all .2s;
}
.done .num { background: var(--done-bg); border-color: var(--done-border); color: var(--done-green); }

.chk {
  width: 24px; height: 24px; border-radius: 50%;
  border: 1.5px solid var(--border2); background: transparent;
  cursor: pointer; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  transition: all .2s; color: transparent; font-size: 11px; font-weight: 700;
}
.chk:hover { border-color: var(--vue); background: rgba(66,184,131,.08); }
.done .chk { background: var(--done-green); border-color: var(--done-green); color:#fff; box-shadow: 0 0 10px rgba(46,160,67,.35); }

.ttl  { flex: 1; font-weight: 500; font-size: 0.9rem; color: var(--text); transition: color .2s; }
.done .ttl { color: var(--text3); text-decoration: line-through; text-decoration-color: var(--done-border); }

.tag {
  font-family: 'DM Mono', monospace; font-size: 0.6rem;
  padding: 2px 9px; border-radius: 20px; font-weight: 500; flex-shrink: 0;
}
.chev { color: var(--text3); font-size: 0.65rem; transition: transform .25s cubic-bezier(.4,0,.2,1), color .2s; flex-shrink: 0; }
.open .chev { transform: rotate(90deg); color: var(--vue); }

/* BODY */
.body { max-height: 0; overflow: hidden; transition: max-height .4s cubic-bezier(.4,0,.2,1); }
.open .body { max-height: 3000px; }
.body-inner { padding: 4px 18px 20px 84px; border-top: 1px solid var(--border); }

.desc {
  margin: 16px 0 12px;
  font-size: 0.85rem; color: var(--text2); line-height: 1.6;
  border-left: 3px solid rgba(66,184,131,.3);
  padding-left: 12px;
}

.sec-title {
  font-family: 'DM Mono', monospace; font-size: 0.62rem;
  letter-spacing: 2px; text-transform: uppercase;
  color: var(--text3); margin: 16px 0 9px;
}

.chips  { display: flex; flex-wrap: wrap; gap: 6px; }
.chip {
  background: var(--surface2); border: 1px solid var(--border2);
  border-radius: 6px; padding: 4px 11px; font-size: 0.78rem; color: var(--text2);
  transition: all .15s;
}
.chip:hover { border-color: var(--vue); color: var(--text); }

.proj {
  background: var(--surface2); border: 1px solid var(--border2);
  border-left: 3px solid var(--gold); border-radius: 0 8px 8px 0;
  padding: 11px 15px;
}
.proj-name { font-weight: 500; font-size: 0.86rem; color: var(--gold); }
.proj-note { font-size: 0.73rem; color: var(--text3); margin-top: 3px; font-family: 'DM Mono', monospace; }

/* CODE BLOCK */
.code-wrap {
  position: relative;
  background: #050810;
  border: 1px solid var(--border2);
  border-radius: 10px;
  overflow: hidden;
  margin-top: 8px;
}
.copy-btn {
  position: absolute; top: 10px; right: 10px;
  background: var(--surface2); border: 1px solid var(--border2);
  color: var(--text2); font-size: 0.7rem; border-radius: 6px;
  padding: 4px 10px; cursor: pointer; transition: all .15s;
  font-family: 'DM Mono', monospace; z-index: 2;
}
.copy-btn:hover { border-color: var(--vue); color: var(--vue); }
.code {
  margin: 0; padding: 18px 16px 18px 16px;
  font-family: 'DM Mono', monospace; font-size: 0.78rem;
  line-height: 1.65; color: #a8c7fa;
  overflow-x: auto; white-space: pre;
}
.code code { color: inherit; background: none; }

@media (max-width: 560px) {
  .body-inner { padding-left: 14px; }
  .row { gap: 10px; padding: 12px 14px; }
  .num { display: none; }
}
</style>
