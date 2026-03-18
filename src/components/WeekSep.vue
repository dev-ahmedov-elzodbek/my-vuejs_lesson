<template>
  <div class="wsep">
    <span class="dot"></span>
    <span class="lbl">{{ title }}</span>
    <span class="line"></span>
    <span class="badge">{{ count }} kun</span>
  </div>
</template>

<script setup>
defineProps({ title: String, count: Number })
</script>

<style scoped>
.wsep { display: flex; align-items: center; gap: 14px; margin: 44px 0 18px; }
.dot  { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); flex-shrink: 0; box-shadow: 0 0 10px var(--gold); }
.lbl  { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.78rem; letter-spacing: 2.5px; text-transform: uppercase; color: var(--gold); white-space: nowrap; }
.line { flex: 1; height: 1px; background: linear-gradient(90deg, var(--border2), transparent); }
.badge { font-family: 'DM Mono', monospace; font-size: 0.68rem; color: var(--text3); background: var(--surface2); border: 1px solid var(--border); padding: 3px 10px; border-radius: 20px; white-space: nowrap; }
</style>
