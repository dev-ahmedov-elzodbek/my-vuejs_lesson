import { ref, computed } from 'vue'

const STORAGE_KEY = 'mvl_done'
const doneSet = ref(new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')))

export function useProgress() {
  const doneCount = computed(() => doneSet.value.size)
  const leftCount = computed(() => 20 - doneSet.value.size)
  const percent   = computed(() => Math.round((doneSet.value.size / 20) * 100))

  function isDone(day) { return doneSet.value.has(day) }

  function toggle(day) {
    const next = new Set(doneSet.value)
    const justDone = !next.has(day)
    if (justDone) next.add(day); else next.delete(day)
    doneSet.value = next
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]))
    return justDone
  }

  return { doneCount, leftCount, percent, isDone, toggle }
}
