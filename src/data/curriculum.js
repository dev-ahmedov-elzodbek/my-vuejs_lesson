export const TAG_COLORS = {
  Kirish:    { color: '#42b883', bg: 'rgba(66,184,131,0.08)',   border: 'rgba(66,184,131,0.3)'  },
  Asoslar:   { color: '#4a9eff', bg: 'rgba(74,158,255,0.08)',   border: 'rgba(74,158,255,0.3)'  },
  Loyiha:    { color: '#f5c842', bg: 'rgba(245,200,66,0.08)',   border: 'rgba(245,200,66,0.3)'  },
  Component: { color: '#9b6dff', bg: 'rgba(155,109,255,0.08)',  border: 'rgba(155,109,255,0.3)' },
  Tooling:   { color: '#ff9f43', bg: 'rgba(255,159,67,0.08)',   border: 'rgba(255,159,67,0.3)'  },
  Router:    { color: '#e05252', bg: 'rgba(224,82,82,0.08)',    border: 'rgba(224,82,82,0.3)'   },
  State:     { color: '#26c6da', bg: 'rgba(38,198,218,0.08)',   border: 'rgba(38,198,218,0.3)'  },
  API:       { color: '#ab47bc', bg: 'rgba(171,71,188,0.08)',   border: 'rgba(171,71,188,0.3)'  },
  Advanced:  { color: '#42b883', bg: 'rgba(66,184,131,0.08)',   border: 'rgba(66,184,131,0.3)'  },
  Forms:     { color: '#ff7043', bg: 'rgba(255,112,67,0.08)',   border: 'rgba(255,112,67,0.3)'  },
  Deploy:    { color: '#f5c842', bg: 'rgba(245,200,66,0.08)',   border: 'rgba(245,200,66,0.3)'  },
  Final:     { color: '#ffffff', bg: 'rgba(255,255,255,0.08)',  border: 'rgba(255,255,255,0.3)' },
}

export const WEEKS = [
  {
    week: 'Hafta 1 — Asoslar',
    days: [
      {
        day: 1, title: "Vue.js bilan tanishuv", tag: "Kirish",
        topics: ["Vue nima?", "CDN orqali ulash", "Vue instance", "{{ }} interpolatsiya"],
        project: "Salom Dunyo! — birinchi Vue sahifasi",
        note: "CDN bilan oddiy HTML faylda",
        description: "Vue.js — bu foydalanuvchi interfeyslari yaratish uchun moʻljallangan JavaScript freymvorkidir. U reaktiv va komponentlarga asoslangan boʻlib, kichik loyihalardan tortib katta enterprize ilovalargacha ishlatiladi.",
        code: `<!-- CDN orqali Vue ulash -->
<script src="https://unpkg.com/vue@3/dist/vue.global.js"><\/script>

<div id="app">
  <h1>{{ message }}</h1>
  <p>Salom, {{ name }}!</p>
</div>

<script>
const { createApp } = Vue

createApp({
  data() {
    return {
      message: "Vue.js ga xush kelibsiz!",
      name: "Elzodbek"
    }
  }
}).mount('#app')
<\/script>`
      },
      {
        day: 2, title: "Ma'lumot bog'lash (Data Binding)", tag: "Asoslar",
        topics: ["v-bind", ":href / :src / :class", "v-model", "reaktiv data"],
        project: "Jonli hisoblash — ikki son qo'shuvchi",
        note: "v-model bilan input → natija",
        description: "Data binding — Vue da HTML atributlarini JavaScript ma'lumotlari bilan bog'lash usuli. v-bind bir tomonlama, v-model ikki tomonlama bog'lashni ta'minlaydi.",
        code: `<template>
  <!-- v-bind (qisqacha :) -->
  <a :href="url">Havolaga o't</a>
  <img :src="imgUrl" :alt="imgAlt" />

  <!-- v-model — ikki tomonlama -->
  <input v-model="ism" placeholder="Ismingiz" />
  <p>Salom, {{ ism }}!</p>

  <!-- Jonli hisoblash -->
  <input v-model.number="a" type="number" />
  <input v-model.number="b" type="number" />
  <p>Natija: {{ a + b }}</p>
</template>

<script setup>
import { ref } from 'vue'

const url    = ref('https://vuejs.org')
const imgUrl = ref('/logo.png')
const imgAlt = ref('Vue logo')
const ism    = ref('')
const a      = ref(0)
const b      = ref(0)
<\/script>`
      },
      {
        day: 3, title: "Shartlar va Ro'yxatlar", tag: "Asoslar",
        topics: ["v-if / v-else / v-else-if", "v-show", "v-for", "key attribute"],
        project: "Talabalar ro'yxati — add / delete / toggle",
        note: "Array bilan dinamik list",
        description: "v-if elementni DOM dan butunlay olib tashlaydi, v-show esa display:none ishlatadi. v-for massiv elementlarini iteratsiya qiladi. key — har elementni noyob aniqlash uchun.",
        code: `<template>
  <p v-if="yosh >= 18">Voyaga yetgan ✅</p>
  <p v-else>Voyaga yetmagan ❌</p>

  <!-- v-show (display:none) -->
  <p v-show="korinsin">Men ko'rinaman!</p>

  <!-- v-for — key MAJBURIY -->
  <ul>
    <li
      v-for="talaba in talabalar"
      :key="talaba.id"
    >
      {{ talaba.ism }} — {{ talaba.baho }}
    </li>
  </ul>

  <input v-model="yangiIsm" @keyup.enter="qosh" />
  <button @click="qosh">Qo'sh</button>
</template>

<script setup>
import { ref } from 'vue'

const yosh      = ref(20)
const korinsin  = ref(true)
const yangiIsm  = ref('')
const talabalar = ref([
  { id: 1, ism: 'Ali',   baho: 95 },
  { id: 2, ism: 'Vali',  baho: 87 },
])

function qosh() {
  if (!yangiIsm.value.trim()) return
  talabalar.value.push({
    id: Date.now(),
    ism: yangiIsm.value.trim(),
    baho: 0
  })
  yangiIsm.value = ''
}
<\/script>`
      },
      {
        day: 4, title: "Hodisalar va Methodlar", tag: "Asoslar",
        topics: ["v-on / @click", "event modifiers (.prevent, .stop)", "methods", "klaviatura hodisalari"],
        project: "Hisoblagich — +/−/reset tugmalar",
        note: "@click bilan interaktiv app",
        description: "Vue da DOM hodisalarini v-on yoki @ bilan tinglash mumkin. Modifierlar hodisani sozlash imkonini beradi: .prevent default ni to'xtatadi, .stop tarqalishni to'xtatadi.",
        code: `<template>
  <div class="counter">
    <h2>{{ son }}</h2>
    <button @click="oshir">+ Oshir</button>
    <button @click="kamayt">− Kamayt</button>
    <button @click="reset">↺ Reset</button>
  </div>

  <!-- .prevent — form default ni to'xtatadi -->
  <form @submit.prevent="yuborish">
    <input v-model="ism" placeholder="Ism" />
    <button type="submit">Yuborish</button>
  </form>

  <!-- .stop — hodisa ko'tarilishini to'xtatadi -->
  <div @click="() => alert('Tashqi')">
    <button @click.stop="() => alert('Ichki')">
      Ichki tugma
    </button>
  </div>

  <!-- Klaviatura -->
  <input
    @keyup.enter="qidirish"
    @keyup.esc="tozala"
    v-model="sorov"
    placeholder="Enter = qidirish, Esc = tozalash"
  />
</template>

<script setup>
import { ref } from 'vue'

const son   = ref(0)
const ism   = ref('')
const sorov = ref('')

const oshir  = () => son.value++
const kamayt = () => son.value--
const reset  = () => son.value = 0
const yuborish = () => alert('Yuborildi: ' + ism.value)
const qidirish = () => console.log('Qidiruv:', sorov.value)
const tozala   = () => sorov.value = ''
<\/script>`
      },
      {
        day: 5, title: "Computed va Watch", tag: "Asoslar",
        topics: ["computed vs methods farqi", "watch", "deep watch", "immediate option"],
        project: "Real vaqt qidiruv filtri",
        note: "computed bilan array filter",
        description: "computed — bog'liq ma'lumotlar o'zgarganda avtomatik qayta hisoblaydi va natijani keshda saqlaydi. watch — o'zgarishni kuzatib, yon ta'sir (API chaqiruv, log, saqlash) ishga tushiradi.",
        code: `<template>
  <input v-model="qidiruv" placeholder="Mahsulot qidirish..." />
  <p>Topildi: <strong>{{ filtrlangan.length }}</strong> ta</p>
  <ul>
    <li v-for="m in filtrlangan" :key="m.id">{{ m.ism }}</li>
  </ul>

  <input v-model="ism"      placeholder="Ism" />
  <input v-model="familiya" placeholder="Familiya" />
  <p>To'liq ism: {{ toliqIsm }}</p>

  <p v-if="saqlandi" class="success">✅ Avtomatik saqlandi!</p>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const qidiruv  = ref('')
const ism      = ref('')
const familiya = ref('')
const saqlandi = ref(false)

const mahsulotlar = ref([
  { id: 1, ism: 'Olma' },
  { id: 2, ism: 'Banan' },
  { id: 3, ism: 'Apelsin' },
  { id: 4, ism: 'Anor' },
])

// COMPUTED — dependency o'zgarganda qayta hisoblaydi
// Metod farqi: computed kesh saqlaydi!
const filtrlangan = computed(() =>
  mahsulotlar.value.filter(m =>
    m.ism.toLowerCase().includes(qidiruv.value.toLowerCase())
  )
)

const toliqIsm = computed(() =>
  [ism.value, familiya.value].filter(Boolean).join(' ')
)

// WATCH — o'zgarishni kuzatib yon ta'sir bajaradi
watch(ism, (yangi, eski) => {
  console.log(eski, '->', yangi)
  saqlandi.value = true
  setTimeout(() => saqlandi.value = false, 2000)
})

// Deep watch — obyekt/massiv ichini kuzatish
watch(mahsulotlar, () => {
  localStorage.setItem('mahsulotlar', JSON.stringify(mahsulotlar.value))
}, { deep: true })
<\/script>`
      },
      {
        day: 6, title: "Class va Style Binding", tag: "Asoslar",
        topics: [":class object syntax", ":class array syntax", ":style binding", "dinamik CSS"],
        project: "Tema almashtiruvchi (dark / light)",
        note: ":class bilan conditional styling",
        description: ":class dinamik ravishda CSS sinflari qo'shish imkonini beradi. :style inline stillarni dinamik qiladi. Bu ikki direktiv komponentlarni interaktiv qilishning asosi.",
        code: `<template>
  <div :class="qorongqi ? 'dark' : 'light'" class="konteyner">

    <button @click="qorongqi = !qorongqi">
      {{ qorongqi ? '☀️ Yorug' : '🌙 Qorong\'i' }}
    </button>

    <!-- Object syntax -->
    <p :class="{ aktiv: aktiv, disabled: !aktiv, xato: xato }">
      Dinamik classlar
    </p>

    <!-- Array syntax -->
    <p :class="['asosiy', hajmClass, { qalin: qalin }]">
      Array va object aralash
    </p>

    <!-- :style binding -->
    <div :style="{
      backgroundColor: rang,
      fontSize: hajm + 'px',
      borderRadius: '8px',
      padding: '16px',
      color: '#fff'
    }">
      Dinamik stil bloki
    </div>

    <label>Rang: <input v-model="rang" type="color" /></label>
    <label>Hajm: <input v-model.number="hajm" type="range" min="12" max="36" /></label>
    <label><input type="checkbox" v-model="qalin" /> Qalin matn</label>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const qorongqi = ref(false)
const aktiv    = ref(true)
const xato     = ref(false)
const qalin    = ref(false)
const rang     = ref('#42b883')
const hajm     = ref(16)

const hajmClass = computed(() =>
  hajm.value > 24 ? 'katta' : 'kichik'
)
<\/script>

<style scoped>
.dark  { background:#1a1a2e; color:#eee; padding:24px; border-radius:12px; }
.light { background:#f5f5f5; color:#222; padding:24px; border-radius:12px; }
.aktiv    { color: #42b883; }
.disabled { opacity: 0.4; }
.xato     { color: #e05252; }
.katta    { font-size: 24px; }
.kichik   { font-size: 14px; }
.qalin    { font-weight: 700; }
<\/style>`
      },
      {
        day: 7, title: "1-Hafta Loyihasi — To-Do List v1", tag: "Loyiha",
        topics: ["Barcha asoslar", "localStorage", "filter: hammasi/aktiv/bajarilgan", "computed statistika"],
        project: "To-Do List v1 — to'liq funksional",
        note: "Add, delete, done, filter + localStorage",
        description: "Birinchi hafta barcha bilimlarini birlashtirgan holda to'liq funksional To-Do List ilovasi. v-model, v-for, v-if, computed, watch va localStorage ishlatiladi.",
        code: `<template>
  <div class="todo">
    <h1>📝 My To-Do List</h1>

    <!-- Qo'shish -->
    <div class="add-row">
      <input
        v-model="yangi"
        @keyup.enter="qosh"
        placeholder="Yangi vazifa yozing..."
        :disabled="yuklanmoqda"
      />
      <button @click="qosh" :disabled="!yangi.trim()">+</button>
    </div>

    <!-- Filter -->
    <div class="filters">
      <button
        v-for="f in filterlar" :key="f.key"
        @click="joriyFilter = f.key"
        :class="{ aktiv: joriyFilter === f.key }"
      >
        {{ f.nom }} ({{ f.key === 'hammasi' ? vazifalar.length
          : f.key === 'aktiv' ? aktivlar.length
          : bajarilganlar.length }})
      </button>
    </div>

    <!-- Ro'yxat -->
    <TransitionGroup name="list" tag="ul">
      <li
        v-for="v in filtrlangan"
        :key="v.id"
        :class="{ done: v.done }"
      >
        <input type="checkbox" :checked="v.done" @change="toggle(v.id)" />
        <span>{{ v.matn }}</span>
        <button @click="ochir(v.id)" class="del">🗑</button>
      </li>
    </TransitionGroup>

    <p v-if="!filtrlangan.length" class="bosh">
      {{ joriyFilter === 'bajarildi' ? 'Bajarilgan vazifa yo\'q' : 'Vazifa yo\'q! 🎉' }}
    </p>

    <!-- Footer statistika -->
    <div class="footer" v-if="vazifalar.length">
      <span>{{ bajarilganlar.length }}/{{ vazifalar.length }} bajarildi</span>
      <button v-if="bajarilganlar.length" @click="tozala">
        Bajarilganlarni o'chir
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const yangi        = ref('')
const joriyFilter  = ref('hammasi')
const yuklanmoqda  = ref(false)

const filterlar = [
  { key: 'hammasi',   nom: 'Hammasi' },
  { key: 'aktiv',     nom: 'Aktiv'   },
  { key: 'bajarildi', nom: 'Bajarildi' },
]

const vazifalar = ref(
  JSON.parse(localStorage.getItem('todo_v1') || '[]')
)

watch(vazifalar, v =>
  localStorage.setItem('todo_v1', JSON.stringify(v)),
  { deep: true }
)

const bajarilganlar = computed(() => vazifalar.value.filter(v => v.done))
const aktivlar      = computed(() => vazifalar.value.filter(v => !v.done))

const filtrlangan = computed(() => {
  if (joriyFilter.value === 'aktiv')     return aktivlar.value
  if (joriyFilter.value === 'bajarildi') return bajarilganlar.value
  return vazifalar.value
})

function qosh() {
  if (!yangi.value.trim()) return
  vazifalar.value.push({ id: Date.now(), matn: yangi.value.trim(), done: false })
  yangi.value = ''
}
function toggle(id) {
  const v = vazifalar.value.find(v => v.id === id)
  if (v) v.done = !v.done
}
function ochir(id) {
  vazifalar.value = vazifalar.value.filter(v => v.id !== id)
}
function tozala() {
  vazifalar.value = aktivlar.value
}
<\/script>

<style scoped>
.list-enter-active, .list-leave-active { transition: all 0.3s ease; }
.list-enter-from { opacity: 0; transform: translateX(-20px); }
.list-leave-to   { opacity: 0; transform: translateX(20px); }
<\/style>`
      },
    ]
  },
  {
    week: 'Hafta 2 — Komponentlar',
    days: [
      {
        day: 8, title: "Komponentlar asoslari", tag: "Component",
        topics: ["SFC — Single File Component", "global vs local registration", "scoped style", "props"],
        project: "Kartochka komponenti — qayta ishlatiluvchi",
        note: "props bilan dinamik card",
        description: "Komponentlar Vue ning asosi. Har bir .vue fayl — template, script, style dan iborat mustaqil blok. scoped style faqat shu komponentga ta'sir qiladi.",
        code: `<!-- src/components/MahsulotCard.vue -->
<template>
  <div class="karta" :class="{ tanlangan: tanlangan }" @click="emit('tanlash', id)">
    <div class="karta-yuqori">
      <span class="kategoriya">{{ kategoriya }}</span>
      <span v-if="chegirma" class="chegirma">-{{ chegirma }}%</span>
    </div>
    <h3>{{ ism }}</h3>
    <p>{{ tavsif }}</p>
    <div class="narx-row">
      <span v-if="chegirma" class="eski-narx">
        {{ narx.toLocaleString() }} so'm
      </span>
      <span class="narx">{{ chegirmaliNarx.toLocaleString() }} so'm</span>
    </div>
    <button @click.stop="emit('savat', id)">🛒 Savatga</button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  id:         { type: Number,  required: true },
  ism:        { type: String,  required: true },
  tavsif:     { type: String,  default: '' },
  narx:       { type: Number,  required: true },
  kategoriya: { type: String,  default: 'Umumiy' },
  chegirma:   { type: Number,  default: 0 },
  tanlangan:  { type: Boolean, default: false },
})

const emit = defineEmits(['tanlash', 'savat'])

const chegirmaliNarx = computed(() =>
  props.chegirma
    ? Math.round(props.narx * (1 - props.chegirma / 100))
    : props.narx
)
<\/script>

<style scoped>
.karta {
  border: 1px solid #1e2a3a; border-radius: 12px;
  padding: 16px; cursor: pointer; transition: all 0.2s;
  background: #0e1117;
}
.karta:hover    { border-color: #42b883; transform: translateY(-2px); }
.karta.tanlangan { border-color: #42b883; box-shadow: 0 0 0 2px rgba(66,184,131,0.3); }
.chegirma { background: #e05252; color: #fff; padding: 2px 8px; border-radius: 4px; }
.eski-narx { text-decoration: line-through; color: #4a6280; margin-right: 8px; }
.narx { color: #f5c842; font-weight: 700; }
<\/style>

<!-- App.vue -->
<template>
  <div class="grid">
    <MahsulotCard
      v-for="m in mahsulotlar" :key="m.id"
      v-bind="m"
      :tanlangan="tanlangan === m.id"
      @tanlash="id => tanlangan = id"
      @savat="id => console.log('Savatga qo\\'shildi:', id)"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import MahsulotCard from './components/MahsulotCard.vue'

const tanlangan = ref(null)
const mahsulotlar = ref([
  { id:1, ism:'MacBook Pro', narx:15000000, kategoriya:'Noutbuk', chegirma:10 },
  { id:2, ism:'iPhone 15',   narx:9000000,  kategoriya:'Telefon',  chegirma:0  },
  { id:3, ism:'AirPods Pro', narx:2500000,  kategoriya:'Audio',    chegirma:15 },
])
<\/script>`
      },
      {
        day: 9, title: "Props va Emit", tag: "Component",
        topics: ["defineProps", "defineEmits", "v-model komponenti", "parent ↔ child"],
        project: "Reyting komponenti ⭐⭐⭐",
        note: "emit bilan ota-komponentga signal",
        description: "Props ma'lumotni ota → bola yo'nalishida uzatadi. Emit esa bola → ota yo'nalishida hodisa yuboradi. defineEmits bilan emit tiplarini e'lon qilish yaxshi amaliyot.",
        code: `<!-- components/YulduzReyting.vue — v-model qo'llab-quvvatlaydi -->
<template>
  <div class="reyting" :class="{ readonly: faqatOqish }">
    <button
      v-for="n in maksimal" :key="n"
      class="yulduz"
      :class="{
        tola:   n <= (ustidagi || modelValue),
        hover:  n <= ustidagi,
        aktiv:  n <= modelValue
      }"
      @mouseenter="!faqatOqish && (ustidagi = n)"
      @mouseleave="!faqatOqish && (ustidagi = 0)"
      @click="!faqatOqish && emit('update:modelValue', n)"
    >★</button>
    <span class="label">{{ modelValue }}/{{ maksimal }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  modelValue:  { type: Number,  default: 0 },
  maksimal:    { type: Number,  default: 5 },
  faqatOqish:  { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
const ustidagi = ref(0)
<\/script>

<style scoped>
.reyting { display: flex; align-items: center; gap: 4px; }
.yulduz {
  font-size: 28px; background: none; border: none;
  cursor: pointer; color: #2a3a4a; transition: all 0.15s;
  padding: 0;
}
.yulduz.tola  { color: #f5c842; transform: scale(1.1); }
.yulduz.hover { color: #f5c84280; }
.readonly .yulduz { cursor: default; }
.label { color: #7a93af; margin-left: 8px; font-size: 0.85rem; }
<\/style>

<!-- Ishlatish -->
<template>
  <h3>Filmni baholang:</h3>
  <YulduzReyting v-model="reyting" />
  <p>Sizning bahongiz: {{ reyting }} ⭐</p>

  <h3>O'rtacha reyting (faqat o'qish):</h3>
  <YulduzReyting :model-value="4" :faqat-oqish="true" />
</template>

<script setup>
import { ref } from 'vue'
import YulduzReyting from './components/YulduzReyting.vue'
const reyting = ref(0)
<\/script>`
      },
      {
        day: 10, title: "Slots", tag: "Component",
        topics: ["default slot", "named slots", "scoped slots", "v-slot / #"],
        project: "Modal dialog komponenti",
        note: "slot bilan moslashuvchan modal",
        description: "Slot — ota komponent bola komponent shabloniga kontent kiritishi uchun joy. Named slotlar bir komponentda bir nechta kontent joyi yaratish imkonini beradi.",
        code: `<!-- components/BaseModal.vue -->
<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="overlay" @click.self="emit('update:modelValue', false)">
        <div class="modal" :class="hajm">

          <!-- NAMED SLOT: header -->
          <div class="modal-header">
            <slot name="header">
              <h3>Modal</h3>
            </slot>
            <button class="yopish" @click="emit('update:modelValue', false)">✕</button>
          </div>

          <!-- DEFAULT SLOT: asosiy kontent -->
          <div class="modal-body">
            <slot />
          </div>

          <!-- NAMED SLOT: footer -->
          <div class="modal-footer" v-if="$slots.footer">
            <slot name="footer" :yopish="() => emit('update:modelValue', false)" />
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
defineProps({
  modelValue: Boolean,
  hajm: { type: String, default: 'orta' } // 'kichik' | 'orta' | 'katta'
})
const emit = defineEmits(['update:modelValue'])
<\/script>

<!-- Ishlatish — App.vue -->
<template>
  <button @click="ochiq = true">Modalni ochish</button>

  <BaseModal v-model="ochiq" hajm="orta">

    <!-- #header — named slot -->
    <template #header>
      <h2>🎉 Tabriklaymiz!</h2>
    </template>

    <!-- Default slot -->
    <p>Vue.js slots mavzusini muvaffaqiyatli o'rgandingiz!</p>
    <ul>
      <li v-for="t in talabalar" :key="t">{{ t }}</li>
    </ul>

    <!-- #footer — scoped slot (yopish funksiya uzatiladi) -->
    <template #footer="{ yopish }">
      <button @click="yopish" style="background:#1e2a3a">Bekor qilish</button>
      <button @click="tasdiqlash(yopish)" style="background:#42b883">Tasdiqlash</button>
    </template>

  </BaseModal>
</template>

<script setup>
import { ref } from 'vue'
import BaseModal from './components/BaseModal.vue'

const ochiq    = ref(false)
const talabalar = ['Props', 'Emit', 'Slots']

function tasdiqlash(yopish) {
  alert('Tasdiqlandi!')
  yopish()
}
<\/script>`
      },
      {
        day: 11, title: "Lifecycle Hooks", tag: "Component",
        topics: ["onBeforeMount", "onMounted", "onUpdated", "onUnmounted", "onErrorCaptured"],
        project: "Vaqt o'lchagich — timer bilan",
        note: "mounted/unmounted lifecycle",
        description: "Lifecycle hooks komponent hayot siklining muhim nuqtalarida kod ishga tushiradi. onMounted — DOM tayyor bo'lganda, onUnmounted — komponent o'chirilganda chaqiriladi.",
        code: `<template>
  <div class="taymer-wrap">
    <div class="taymer-display">{{ formatVaqt(soniya) }}</div>

    <div class="tugmalar">
      <button @click="boshlash" :disabled="ishlamoqda" class="green">
        ▶ Boshlash
      </button>
      <button @click="toxtatish" :disabled="!ishlamoqda" class="yellow">
        ⏸ To'xtatish
      </button>
      <button @click="reset" class="red">
        ↺ Reset
      </button>
    </div>

    <div class="tarix" v-if="tarix.length">
      <h4>Belgilar:</h4>
      <span v-for="(t, i) in tarix" :key="i" class="belgi">
        {{ formatVaqt(t) }}
      </span>
      <button @click="belgilash" :disabled="!ishlamoqda">🚩 Belgi</button>
    </div>
    <button v-else-if="ishlamoqda" @click="belgilash">🚩 Belgi qo'shish</button>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, onUpdated } from 'vue'

const soniya     = ref(0)
const ishlamoqda = ref(false)
const tarix      = ref([])
let   interval   = null

// onMounted — komponent DOM ga ulangandan keyin
onMounted(() => {
  console.log('✅ Taymer komponenti yuklandi')
  document.title = '⏱ Taymer'
})

// onUpdated — reaktiv ma'lumot o'zgarib DOM yangilanganda
onUpdated(() => {
  if (ishlamoqda.value) {
    document.title = '⏱ ' + formatVaqt(soniya.value)
  }
})

// onUnmounted — komponent o'chirilganda (memory leak oldini olish!)
onUnmounted(() => {
  if (interval) clearInterval(interval)
  document.title = 'My Vue.js Lesson'
  console.log('🗑 Taymer komponenti o\'chirildi')
})

function boshlash() {
  ishlamoqda.value = true
  interval = setInterval(() => soniya.value++, 1000)
}
function toxtatish() {
  ishlamoqda.value = false
  clearInterval(interval)
}
function reset() {
  toxtatish()
  soniya.value = 0
  tarix.value  = []
}
function belgilash() {
  tarix.value.push(soniya.value)
}
function formatVaqt(s) {
  const h = String(Math.floor(s / 3600)).padStart(2, '0')
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const sec = String(s % 60).padStart(2, '0')
  return \`\${h}:\${m}:\${sec}\`
}
<\/script>`
      },
      {
        day: 12, title: "Vue CLI va Vite", tag: "Tooling",
        topics: ["npm create vue@latest", "vite.config.js", "fayl tuzilmasi", "alias @ sozlash"],
        project: "Vite bilan professional loyiha sozlash",
        note: "npm run dev — http://localhost:5173",
        description: "Vite — ultra tez build tool. Vue loyihalarini professional tarzda sozlash uchun npm create vue@latest buyrug'i ishlatiladi. Hot Module Replacement (HMR) kodni saqlaganda sahifani yangilaydi.",
        code: `# === YANGI LOYIHA YARATISH ===
npm create vue@latest my-app

# Savollar:
# Add TypeScript?              → No
# Add JSX Support?             → No
# Add Vue Router?              → Yes  ✅
# Add Pinia?                   → Yes  ✅
# Add Vitest?                  → No
# Add ESLint?                  → Yes  ✅
# Add Prettier?                → Yes  ✅

cd my-app
npm install
npm run dev
# → http://localhost:5173 🚀

# === LOYIHA TUZILMASI ===
my-app/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/         # CSS, rasmlar, fontlar
│   │   └── main.css
│   ├── components/     # Kichik qayta ishlatiluvchi komponentlar
│   │   └── HelloWorld.vue
│   ├── composables/    # useXxx pattern
│   ├── router/
│   │   └── index.js    # Route konfiguratsiya
│   ├── stores/         # Pinia storlar
│   ├── views/          # Sahifalar (router bilan)
│   │   ├── HomeView.vue
│   │   └── AboutView.vue
│   ├── App.vue
│   └── main.js
├── index.html
├── vite.config.js
├── package.json
└── .gitignore

# === vite.config.js ===
import { defineConfig } from 'vite'
import vue  from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // @ = src/ papkasiga alias
      // import X from '@/components/X.vue'
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 3000,  // default 5173 o'rniga
    open: true,  // browser avtomatik ochilsin
  }
})`
      },
      {
        day: 13, title: "Vue Router — Asoslar", tag: "Router",
        topics: ["createRouter", "router-link", "router-view", "useRoute / useRouter", "navigation guards"],
        project: "Ko'p sahifali portfolio sayt",
        note: "Bosh + Portfolio + Kontakt + 404",
        description: "Vue Router SPA larda URL va komponentlar o'rtasida aloqa o'rnatadi. Navigation guards sahifaga kirishni nazorat qiladi (auth tekshirish va h.k.).",
        code: `# npm install vue-router

# src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: 'Bosh sahifa' }
  },
  {
    path: '/portfolio',
    name: 'portfolio',
    component: () => import('@/views/PortfolioView.vue'),
    meta: { title: 'Portfolio' }
  },
  {
    path: '/loyiha/:id',
    name: 'loyiha',
    component: () => import('@/views/LoyihaView.vue'),
  },
  {
    path: '/kontakt',
    name: 'kontakt',
    component: () => import('@/views/KontaktView.vue'),
    meta: { auth: true }  // faqat login bo'lganlar
  },
  {
    path: '/:pathMatch(.*)*',  // 404
    component: () => import('@/views/NotFound.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }), // sahifa tepasiga scroll
})

// Global navigation guard
router.beforeEach((to, from) => {
  document.title = to.meta.title || 'Portfolio'
  if (to.meta.auth && !localStorage.getItem('token')) {
    return { name: 'home' }  // redirect
  }
})

export default router

<!-- App.vue -->
<template>
  <nav>
    <RouterLink to="/"          :class="{ aktiv: $route.path === '/' }">Bosh sahifa</RouterLink>
    <RouterLink to="/portfolio"  active-class="aktiv">Portfolio</RouterLink>
    <RouterLink to="/kontakt"    active-class="aktiv">Kontakt</RouterLink>
  </nav>
  <RouterView v-slot="{ Component }">
    <Transition name="fade" mode="out-in">
      <component :is="Component" />
    </Transition>
  </RouterView>
</template>

<!-- LoyihaView.vue — dinamik route -->
<script setup>
import { useRoute, useRouter } from 'vue-router'

const route  = useRoute()
const router = useRouter()

const id = route.params.id  // URL dan :id

function ortga() {
  router.push({ name: 'portfolio' })
  // yoki: router.back()
}
<\/script>`
      },
      {
        day: 14, title: "2-Hafta Loyihasi — To-Do v2", tag: "Loyiha",
        topics: ["Komponentlarga bo'lish", "props/emit zanjiri", "Router integratsiya", "SRP prinsipi"],
        project: "To-Do List v2 — komponentlarga bo'lingan",
        note: "Header, List, Item, Footer komponentlari",
        description: "Single Responsibility Principle (SRP) — har bir komponent faqat bitta mas'uliyatga ega bo'lishi kerak. Bu kod o'qilishini va qayta ishlatilishini yaxshilaydi.",
        code: `<!-- Komponentlar tuzilmasi (SRP) -->
src/components/todo/
├── TodoApp.vue       ← Asosiy koordinator
├── TodoHeader.vue    ← Sarlavha + progress
├── TodoInput.vue     ← Yangi qo'shish
├── TodoFilter.vue    ← Filter tugmalari
├── TodoList.vue      ← Ro'yxat konteyneri
├── TodoItem.vue      ← Bitta element (SRP!)
└── TodoFooter.vue    ← Statistika + tozalash

<!-- TodoItem.vue — faqat bitta element -->
<template>
  <li class="todo-item" :class="{ done: vazifa.done }">
    <label class="check-label">
      <input
        type="checkbox"
        :checked="vazifa.done"
        @change="emit('toggle', vazifa.id)"
      />
      <span class="custom-check"></span>
    </label>

    <span v-if="!tahrirda" class="matn" @dblclick="tahrirni_boshlash">
      {{ vazifa.matn }}
    </span>
    <input
      v-else
      ref="inputRef"
      v-model="tahrirlangan"
      @keyup.enter="saqlash"
      @keyup.esc="bekor"
      @blur="saqlash"
      class="tahrir-input"
    />

    <div class="amallar">
      <button @click="tahrirni_boshlash" title="Tahrirlash">✏️</button>
      <button @click="emit('ochir', vazifa.id)" title="O'chirish">🗑</button>
    </div>
  </li>
</template>

<script setup>
import { ref, nextTick } from 'vue'

const props = defineProps({ vazifa: { type: Object, required: true } })
const emit  = defineEmits(['toggle', 'ochir', 'tahrir'])

const tahrirda    = ref(false)
const tahrirlangan = ref('')
const inputRef    = ref(null)

async function tahrirni_boshlash() {
  tahrirlangan.value = props.vazifa.matn
  tahrirda.value     = true
  await nextTick()   // DOM yangilanishini kutish
  inputRef.value?.focus()
}

function saqlash() {
  if (tahrirlangan.value.trim()) {
    emit('tahrir', { id: props.vazifa.id, matn: tahrirlangan.value.trim() })
  }
  tahrirda.value = false
}

function bekor() { tahrirda.value = false }
<\/script>`
      }
    ]
  },
  {
    week: 'Hafta 3 — State va API',
    days: [
      {
        day: 15, title: "Pinia — State Management", tag: "State",
        topics: ["defineStore", "state / getters / actions", "storeToRefs", "persist plugin"],
        project: "Savatcha (Cart) — Pinia bilan",
        note: "mahsulot qo'shish / o'chirish / jami",
        description: "Pinia Vue 3 uchun rasmiy state management. Vuex dan farqli o'laroq Composition API da yozilgan, TypeScript bilan yaxshi ishlaydi va DevTools ni qo'llab-quvvatlaydi.",
        code: `# npm install pinia

# src/main.js
import { createPinia } from 'pinia'
app.use(createPinia())

# src/stores/savat.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useSavatStore = defineStore('savat', () => {

  // === STATE ===
  const elementlar = ref([])

  // === GETTERS ===
  const jami = computed(() =>
    elementlar.value.reduce((sum, e) => sum + e.narx * e.miqdor, 0)
  )
  const umumiyMiqdor = computed(() =>
    elementlar.value.reduce((sum, e) => sum + e.miqdor, 0)
  )
  const bosh = computed(() => elementlar.value.length === 0)

  // === ACTIONS ===
  function qosh(mahsulot) {
    const mavjud = elementlar.value.find(e => e.id === mahsulot.id)
    if (mavjud) {
      mavjud.miqdor++
    } else {
      elementlar.value.push({ ...mahsulot, miqdor: 1 })
    }
  }

  function kamayt(id) {
    const e = elementlar.value.find(e => e.id === id)
    if (!e) return
    if (e.miqdor > 1) e.miqdor--
    else ochir(id)
  }

  function ochir(id) {
    elementlar.value = elementlar.value.filter(e => e.id !== id)
  }

  function tozala() { elementlar.value = [] }

  return { elementlar, jami, umumiyMiqdor, bosh, qosh, kamayt, ochir, tozala }
})

<!-- SavatIcon.vue -->
<template>
  <button class="savat-btn">
    🛒
    <span v-if="!bosh" class="badge">{{ umumiyMiqdor }}</span>
  </button>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useSavatStore } from '@/stores/savat'

const store = useSavatStore()
// storeToRefs — reaktivlikni yo'qotmasdan destructure
const { umumiyMiqdor, bosh } = storeToRefs(store)
<\/script>

<!-- MahsulotCard.vue — store ga qo'shish -->
<script setup>
import { useSavatStore } from '@/stores/savat'
const savatStore = useSavatStore()
// To'g'ridan-to'g'ri action chaqirish:
// savatStore.qosh(mahsulot)
<\/script>`
      },
      {
        day: 16, title: "Axios va API so'rovlari", tag: "API",
        topics: ["axios instance", "interceptors", "GET/POST/PUT/DELETE", "error handling"],
        project: "Foydalanuvchilar ro'yxati — JSONPlaceholder API",
        note: "real API dan CRUD amallar",
        description: "Axios HTTP so'rovlar uchun eng mashhur kutubxona. Interceptorlar har bir so'rov/javobga avtomatik ishlov berish imkonini beradi (token qo'shish, xatolarni ushlash).",
        code: `# npm install axios

# src/api/index.js — axios instance
import axios from 'axios'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
})

// REQUEST interceptor — token qo'shish
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = \`Bearer \${token}\`
  return config
})

// RESPONSE interceptor — xatolarni ushlash
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api

# src/api/foydalanuvchilar.js
import api from './index'

export const foydalanuvchilarAPI = {
  hammasi:  ()       => api.get('/users'),
  bittasi:  (id)     => api.get(\`/users/\${id}\`),
  yaratish: (data)   => api.post('/users', data),
  yangilash: (id, d) => api.put(\`/users/\${id}\`, d),
  ochirish:  (id)    => api.delete(\`/users/\${id}\`),
}

<!-- components/FoydalanuvchilarRoyxat.vue -->
<template>
  <div>
    <div v-if="yuklanmoqda" class="loading">⏳ Yuklanmoqda...</div>
    <div v-else-if="xato"   class="error">⚠️ {{ xato }}</div>
    <ul v-else>
      <li v-for="f in foydalanuvchilar" :key="f.id">
        <strong>{{ f.name }}</strong>
        <span>{{ f.email }}</span>
        <button @click="ochir(f.id)">🗑</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { foydalanuvchilarAPI } from '@/api/foydalanuvchilar'

const foydalanuvchilar = ref([])
const yuklanmoqda      = ref(false)
const xato             = ref('')

async function yuklash() {
  yuklanmoqda.value = true
  xato.value = ''
  try {
    const { data } = await foydalanuvchilarAPI.hammasi()
    foydalanuvchilar.value = data
  } catch (e) {
    xato.value = e.response?.data?.message || 'Xatolik yuz berdi'
  } finally {
    yuklanmoqda.value = false
  }
}

async function ochir(id) {
  await foydalanuvchilarAPI.ochirish(id)
  foydalanuvchilar.value = foydalanuvchilar.value.filter(f => f.id !== id)
}

onMounted(yuklash)
<\/script>`
      },
      {
        day: 17, title: "Composition API", tag: "Advanced",
        topics: ["ref vs reactive", "composables pattern", "provide/inject", "useXxx konvensiya"],
        project: "useApi — universal ma'lumot yuklash composable",
        note: "Composition API bilan kodni qayta ishlatish",
        description: "Composition API mantiqni funksiyalarga ajratib, qayta ishlatiluvchi composables yaratish imkonini beradi. Options API dan farqli o'laroq, bir xil mantiq bir joyda to'planadi.",
        code: `// src/composables/useApi.js
// Universal ma'lumot yuklash composable
import { ref, computed } from 'vue'

export function useApi(apiFn) {
  const malumot     = ref(null)
  const yuklanmoqda = ref(false)
  const xato        = ref(null)
  const muvaffaqiyat = computed(() => !yuklanmoqda.value && !xato.value && malumot.value !== null)

  async function bajar(...args) {
    yuklanmoqda.value = true
    xato.value = null
    try {
      const res = await apiFn(...args)
      malumot.value = res.data ?? res
      return malumot.value
    } catch (e) {
      xato.value = e.response?.data?.message || e.message
      throw e
    } finally {
      yuklanmoqda.value = false
    }
  }

  function tozala() {
    malumot.value = null
    xato.value = null
  }

  return { malumot, yuklanmoqda, xato, muvaffaqiyat, bajar, tozala }
}

// src/composables/useDebounce.js
import { ref, watch } from 'vue'

export function useDebounce(qiymat, kechikish = 300) {
  const kechiktirilgan = ref(qiymat.value)

  watch(qiymat, (yangi) => {
    const timer = setTimeout(() => {
      kechiktirilgan.value = yangi
    }, kechikish)
    return () => clearTimeout(timer)
  })

  return kechiktirilgan
}

<!-- Komponentda ishlatish -->
<template>
  <input v-model="qidiruv" placeholder="Qidirish..." />

  <div v-if="yuklanmoqda">Yuklanmoqda...</div>
  <div v-else-if="xato">Xato: {{ xato }}</div>
  <ul v-else>
    <li v-for="f in malumot" :key="f.id">{{ f.name }}</li>
  </ul>
</template>

<script setup>
import { ref, watch } from 'vue'
import axios from 'axios'
import { useApi }      from '@/composables/useApi'
import { useDebounce } from '@/composables/useDebounce'

const { malumot, yuklanmoqda, xato, bajar } = useApi(
  (q) => axios.get(\`https://jsonplaceholder.typicode.com/users?name_like=\${q}\`)
)

const qidiruv         = ref('')
const kechiktirilgan  = useDebounce(qidiruv, 400)

watch(kechiktirilgan, (q) => {
  if (q) bajar(q)
}, { immediate: true })
<\/script>`
      },
      {
        day: 18, title: "Formalar va Validatsiya", tag: "Forms",
        topics: ["reactive forma", "real-time validatsiya", "custom validator", "submit + reset"],
        project: "Ro'yxatdan o'tish formasi",
        note: "email, parol, tasdiqlash + xato xabarlari",
        description: "Murakkab formalar bilan ishlash uchun reactive ob'ekt, validatsiya funksiyalari va submit handling ishlatiladi. Har bir maydon uchun xato xabarlari real vaqtda ko'rsatiladi.",
        code: `<template>
  <div class="forma-wrap">
    <form @submit.prevent="yuborish" novalidate>
      <h2>Hisob yaratish</h2>

      <div
        v-for="maydon in maydonlar"
        :key="maydon.key"
        class="guruh"
        :class="{ xato: tegdi[maydon.key] && xatolar[maydon.key] }"
      >
        <label>{{ maydon.nom }} <span class="yulduz">*</span></label>
        <input
          v-model="forma[maydon.key]"
          :type="maydon.type || 'text'"
          :placeholder="maydon.placeholder"
          @blur="tegdi[maydon.key] = true"
        />
        <Transition name="shake">
          <span
            v-if="tegdi[maydon.key] && xatolar[maydon.key]"
            class="xato-matn"
          >
            ⚠ {{ xatolar[maydon.key] }}
          </span>
        </Transition>
      </div>

      <!-- Kuchli parol indikatori -->
      <div class="kuch-indikator" v-if="forma.parol">
        <div
          v-for="i in 4" :key="i"
          class="kuch-blok"
          :class="parolKuchi >= i ? kuchRang : ''"
        ></div>
        <span>{{ kuchMatni }}</span>
      </div>

      <!-- Progress -->
      <div class="progress">
        <div class="progress-bar" :style="{ width: toldirilgan + '%' }"></div>
      </div>
      <p class="progress-matn">{{ toldirilgan }}% to'ldirildi</p>

      <button
        type="submit"
        :disabled="!togri || yuborilmoqda"
        class="submit-btn"
      >
        {{ yuborilmoqda ? '⏳ Yuborilmoqda...' : '✅ Hisob yaratish' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { reactive, computed, ref } from 'vue'

const yuborilmoqda = ref(false)

const forma = reactive({
  ism: '', familiya: '', email: '', parol: '', tasdiq: '', telefon: ''
})
const tegdi = reactive({
  ism: false, familiya: false, email: false,
  parol: false, tasdiq: false, telefon: false
})

const maydonlar = [
  { key: 'ism',      nom: 'Ism',        placeholder: 'Ali' },
  { key: 'familiya', nom: 'Familiya',    placeholder: 'Valiyev' },
  { key: 'email',    nom: 'Email',       type: 'email', placeholder: 'ali@email.com' },
  { key: 'parol',    nom: 'Parol',       type: 'password', placeholder: 'Kamida 8 belgi' },
  { key: 'tasdiq',   nom: 'Tasdiqlash',  type: 'password', placeholder: 'Parolni qayta kiriting' },
  { key: 'telefon',  nom: 'Telefon',     placeholder: '+998 90 000 00 00' },
]

const xatolar = computed(() => ({
  ism:      forma.ism.length < 2           ? 'Kamida 2 harf'        : '',
  familiya: forma.familiya.length < 2      ? 'Kamida 2 harf'        : '',
  email:    !/\S+@\S+\.\S+/.test(forma.email) ? 'Email noto\'g\'ri' : '',
  parol:    forma.parol.length < 8         ? 'Kamida 8 belgi'       : '',
  tasdiq:   forma.parol !== forma.tasdiq   ? 'Parollar mos emas'    : '',
  telefon:  !/^\+?[\d\s]{9,13}$/.test(forma.telefon) ? 'Telefon noto\'g\'ri' : '',
}))

const togri = computed(() => Object.values(xatolar.value).every(x => !x))

const toldirilgan = computed(() => {
  const barchaMaydonlar = Object.values(forma)
  const toliqlangan = barchaMaydonlar.filter(v => v.trim()).length
  return Math.round((toliqlangan / barchaMaydonlar.length) * 100)
})

const parolKuchi = computed(() => {
  const p = forma.parol
  let kuch = 0
  if (p.length >= 8)          kuch++
  if (/[A-Z]/.test(p))        kuch++
  if (/[0-9]/.test(p))        kuch++
  if (/[^A-Za-z0-9]/.test(p)) kuch++
  return kuch
})
const kuchRang  = computed(() => ['','qizil','sariq','moviy','yashil'][parolKuchi.value])
const kuchMatni = computed(() => ['','Juda zaif','Zaif','O\'rtacha','Kuchli'][parolKuchi.value])

async function yuborish() {
  Object.keys(tegdi).forEach(k => tegdi[k] = true)
  if (!togri.value) return

  yuborilmoqda.value = true
  await new Promise(r => setTimeout(r, 1500)) // API simulation
  yuborilmoqda.value = false
  alert('🎉 Hisob muvaffaqiyatli yaratildi!')
}
<\/script>`
      }
    ]
  },
  {
    week: 'Hafta 4 — Final Loyiha',
    days: [
      {
        day: 19, title: "Optimallashtirish va Deploy", tag: "Deploy",
        topics: ["Lazy loading", "v-memo", "npm run build", "Vercel / Netlify deploy"],
        project: "Loyihani internetga chiqarish",
        note: "vercel.json + .gitignore + deploy",
        description: "Production deploy qilishdan oldin loyihani optimallashtirish muhim. Lazy loading dastlabki yuklanish vaqtini qisqartiradi. Vercel GitHub bilan integratsiya qilib, har pushda avtomatik deploy qiladi.",
        code: `# ============================
# 1. PRODUCTION BUILD
# ============================
npm run build
# → dist/ papkasi yaratiladi
# → HTML, CSS, JS minify qilinadi

npm run preview
# → http://localhost:4173 (build tekshirish)

# ============================
# 2. VERCEL DEPLOY
# ============================

# vercel.json (loyiha root da)
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}

# .gitignore (muhim!)
node_modules/
dist/
.env
.env.local

# Terminal:
git add .
git commit -m "ready for deploy"
git push origin main
# → Vercel avtomatik deploy qiladi! 🚀

# ============================
# 3. LAZY LOADING
# ============================

# router/index.js — sahifalarni lazy load
const routes = [
  {
    path: '/portfolio',
    // Faqat shu sahifaga kirganda yuklanadi!
    component: () => import('@/views/PortfolioView.vue'),
  },
]

# components — defineAsyncComponent
import { defineAsyncComponent } from 'vue'

const OgirChart = defineAsyncComponent({
  loader:           () => import('./components/OgirChart.vue'),
  loadingComponent: SpinnerView,   // yuklanayotganda
  errorComponent:   XatoView,      // xatolikda
  delay:            200,           // spinner ko'rsatish kechikishi
  timeout:          5000,          // 5 soniyadan keyin xato
})

# ============================
# 4. v-memo — optimizatsiya
# ============================
<template>
  <!-- Faqat item.aktiv o'zgarganda qayta render bo'ladi -->
  <div
    v-for="item in kattaRoyxat"
    :key="item.id"
    v-memo="[item.aktiv, item.tanlangan]"
  >
    {{ item.matn }}
  </div>
</template>`
      },
      {
        day: 20, title: "Final Loyiha — To-Do Pro 🏆", tag: "Final",
        topics: ["Pinia + Router + Axios + Composition API", "Auth simulation", "CRUD", "Deploy"],
        project: "To-Do Pro — professional darajadagi ilova",
        note: "20 kunlik bilimlar birlashtirilgan final loyiha",
        description: "Tabriklaymiz! 20 kunlik sayohat yakunlanmoqda. Bu loyihada barcha o'rganilganlar birlashtiriladi: Vue 3, Composition API, Pinia, Vue Router, Axios, validatsiya va deploy.",
        code: `# 20 kunlik o'rganilganlar xulosa:

# ✅ HAFTA 1 — ASOSLAR
# → {{ interpolatsiya }}, v-bind, v-model
# → v-if, v-for, @click, computed, watch
# → :class, :style binding

# ✅ HAFTA 2 — KOMPONENTLAR
# → SFC (.vue), props, emit, defineEmits
# → slots (default, named, scoped)
# → lifecycle: onMounted, onUnmounted
# → Vite, Vue Router

# ✅ HAFTA 3 — STATE VA API
# → Pinia: defineStore, storeToRefs
# → Axios: interceptors, CRUD
# → Composition API: composables pattern
# → Forma validatsiya

# ✅ HAFTA 4 — DEPLOY
# → npm run build → dist/
# → vercel.json konfiguratsiya
# → Lazy loading, v-memo

# ==========================================
# FINAL LOYIHA — To-Do Pro arxitekturasi:
# ==========================================

src/
├── api/
│   ├── index.js          ← axios instance + interceptors
│   └── todos.js          ← CRUD API funksiyalar
├── composables/
│   ├── useApi.js         ← universal fetch composable
│   ├── useAuth.js        ← login/logout/token
│   └── useLocalStorage.js
├── stores/
│   ├── auth.js           ← foydalanuvchi holati
│   └── todos.js          ← todos CRUD + filter
├── router/
│   └── index.js          ← guards + lazy routes
├── views/
│   ├── LoginView.vue
│   ├── HomeView.vue      ← todos bosh sahifa
│   ├── StatsView.vue     ← grafik statistika
│   └── NotFoundView.vue
└── components/
    ├── todo/
    │   ├── TodoInput.vue
    │   ├── TodoList.vue
    │   └── TodoItem.vue  ← inline edit + drag
    └── ui/
        ├── BaseModal.vue
        ├── BaseButton.vue
        └── LoadingSpinner.vue

# Keyingi qadamlar:
# 🔥 Nuxt.js — SSR bilan Vue
# 🔥 TypeScript + Vue 3
# 🔥 Vitest — Vue testing
# 🔥 Vue Query (tanstack)

# Siz Vue.js ni muvaffaqiyatli o'rgandingiz! 🎉`
      }
    ]
  }
]
