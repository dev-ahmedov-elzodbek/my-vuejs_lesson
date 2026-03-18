<template>
  <header>
    <div class="inner">
      <div class="brand">
        <svg class="logo" viewBox="0 0 261.76 226.69" xmlns="http://www.w3.org/2000/svg">
          <path d="M161.096.001l-30.224 52.35L100.647.001H-.005l130.877 226.69L261.749.001z" fill="#41b883"/>
          <path d="M161.096.001l-30.224 52.35L100.647.001H52.346l78.526 136.01L209.398.001z" fill="#34495e"/>
        </svg>
        <div>
          <div class="title">My Vue.js Lesson</div>
          <div class="sub">20 kunlik o'quv rejasi</div>
        </div>
      </div>
      <div class="right">
        <span class="nums"><b>{{ doneCount }}</b>/20</span>
        <div class="bar"><div class="fill" :style="{ width: percent + '%' }"></div></div>
        <span class="pct">{{ percent }}%</span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useProgress } from '../composables/useProgress.js'
const { doneCount, percent } = useProgress()
</script>

<style scoped>
header {
  position: sticky; top: 0; z-index: 200;
  background: rgba(7,9,13,0.94);
  backdrop-filter: blur(24px);
  border-bottom: 1px solid var(--border);
}
.inner {
  max-width: 1020px; margin: 0 auto;
  height: 68px; padding: 0 28px;
  display: flex; align-items: center; justify-content: space-between;
}
.brand { display: flex; align-items: center; gap: 12px; }
.logo  { width: 32px; height: 32px; flex-shrink: 0; }
.title { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.05rem; color: var(--vue); }
.sub   { font-family: 'DM Mono', monospace; font-size: 0.65rem; color: var(--text3); margin-top: 1px; }
.right { display: flex; align-items: center; gap: 12px; }
.nums  { font-family: 'DM Mono', monospace; font-size: 0.78rem; color: var(--text2); }
.nums b { color: var(--vue); }
.bar   { width: 120px; height: 4px; background: var(--border2); border-radius: 2px; overflow: hidden; }
.fill  { height: 100%; background: linear-gradient(90deg, var(--vue), var(--gold)); border-radius: 2px; transition: width .6s cubic-bezier(.4,0,.2,1); }
.pct   { font-family: 'DM Mono', monospace; font-size: 0.72rem; color: var(--text3); min-width: 36px; }
@media (max-width: 560px) {
  .inner  { padding: 0 14px; }
  .bar    { width: 70px; }
  .pct    { display: none; }
}
</style>
