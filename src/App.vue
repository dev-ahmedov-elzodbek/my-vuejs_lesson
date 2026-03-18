<template>
  <div id="confetti-wrap" class="confetti-wrap"></div>

  <AppHeader />

  <main>
    <StatsRow />

    <template v-for="wk in WEEKS" :key="wk.week">
      <WeekSep :title="wk.week" :count="wk.days.length" />

      <DayCard
        v-for="(item, idx) in wk.days"
        :key="item.day"
        v-bind="item"
        :delay="getDelay(wk.week, idx)"
      />
    </template>
  </main>
</template>

<script setup>
import { WEEKS } from './data/curriculum.js'
import AppHeader from './components/AppHeader.vue'
import StatsRow  from './components/StatsRow.vue'
import WeekSep   from './components/WeekSep.vue'
import DayCard   from './components/DayCard.vue'

const offsets = {}
let total = 0
WEEKS.forEach(w => { offsets[w.week] = total; total += w.days.length })

function getDelay(week, idx) {
  return (offsets[week] + idx) * 0.028
}
</script>

<style>
@keyframes cFall {
  0%   { transform: translateY(-20px) rotate(0deg);   opacity: 1; }
  100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
}
.confetti-wrap {
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  pointer-events: none; z-index: 9999; overflow: hidden;
}
main {
  max-width: 1020px; margin: 0 auto;
  padding: 36px 24px 80px;
  position: relative; z-index: 1;
}
@media (max-width: 600px) {
  main { padding: 22px 12px 60px; }
}
</style>
