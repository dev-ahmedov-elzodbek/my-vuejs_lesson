<template>
  <div class="stats">
    <div class="box s1">
      <div class="num">{{ doneCount }}</div>
      <div class="lbl">Bajarildi</div>
    </div>
    <div class="box s2">
      <div class="num">{{ leftCount }}</div>
      <div class="lbl">Qoldi</div>
    </div>
    <div class="box s3">
      <div class="num">{{ percent }}%</div>
      <div class="lbl">Jarayon</div>
    </div>
  </div>
</template>

<script setup>
import { useProgress } from '../composables/useProgress.js'
const { doneCount, leftCount, percent } = useProgress()
</script>

<style scoped>
.stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; margin-bottom: 44px; }
.box {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 14px; padding: 20px 22px;
  position: relative; overflow: hidden; transition: border-color .2s;
}
.box::after {
  content:''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  opacity: 0; transition: opacity .3s;
}
.s1::after { background: var(--vue);  }
.s2::after { background: var(--gold); }
.s3::after { background: var(--blue); }
.box:hover::after { opacity: 1; }
.num { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 2.2rem; line-height: 1; margin-bottom: 5px; }
.s1 .num { color: var(--vue);  }
.s2 .num { color: var(--gold); }
.s3 .num { color: var(--blue); }
.lbl { font-family: 'DM Mono', monospace; font-size: 0.7rem; color: var(--text3); text-transform: uppercase; letter-spacing: 1px; }
@media (max-width: 560px) { .box { padding: 14px; } .num { font-size: 1.7rem; } }
</style>
