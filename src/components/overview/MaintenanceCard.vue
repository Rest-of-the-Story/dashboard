<script setup lang="ts">
import { Wrench, Check, ArrowRight } from 'lucide-vue-next';
import maintenance from '@/config/maintenance';
import { monthName } from '@/composables/useReports';

/**
 * What was done on the site this month and what's next, written by hand at
 * each check-in (src/config/maintenance.ts). The month is named rather than
 * called "this month", so the card stays true until the next update.
 */
const [latest, ...earlier] = maintenance.months;

const updated = new Date(`${maintenance.updated}T12:00:00`).toLocaleDateString('en-US', {
  month: 'long', day: 'numeric', year: 'numeric',
});
</script>

<template>
  <section class="card" aria-labelledby="maintenance-title">
    <div class="card__head">
      <h2 id="maintenance-title" class="card__title"><Wrench :size="18" aria-hidden="true" /> Website maintenance</h2>
      <span class="maint__updated">Updated {{ updated }}</span>
    </div>

    <div class="maint__columns">
      <div v-if="latest">
        <h3 class="maint__heading">Done in {{ monthName(latest.month) }}</h3>
        <ul class="maint__list">
          <li v-for="item in latest.done" :key="item.title">
            <Check :size="16" class="maint__icon" aria-hidden="true" />
            <div><strong>{{ item.title }}</strong><p v-if="item.detail">{{ item.detail }}</p></div>
          </li>
        </ul>
      </div>
      <div>
        <h3 class="maint__heading">Coming up</h3>
        <ul class="maint__list">
          <li v-for="item in maintenance.comingUp" :key="item.title">
            <ArrowRight :size="16" class="maint__icon" aria-hidden="true" />
            <div><strong>{{ item.title }}</strong><p v-if="item.detail">{{ item.detail }}</p></div>
          </li>
        </ul>
      </div>
    </div>

    <details v-if="earlier.length" class="maint__earlier">
      <summary>Earlier months</summary>
      <div v-for="m in earlier" :key="m.month" class="maint__past">
        <h3 class="maint__heading">{{ monthName(m.month) }}</h3>
        <ul class="maint__list">
          <li v-for="item in m.done" :key="item.title">
            <Check :size="16" class="maint__icon" aria-hidden="true" />
            <div><strong>{{ item.title }}</strong><p v-if="item.detail">{{ item.detail }}</p></div>
          </li>
        </ul>
      </div>
    </details>
  </section>
</template>

<style scoped>
.maint__updated { font-size: 0.75rem; color: var(--color-text-secondary); }
.maint__columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 1.5rem 2rem; }
.maint__heading { margin-bottom: 0.625rem; font-size: 0.875rem; font-weight: 700; color: var(--color-text); }
.maint__list { list-style: none; display: flex; flex-direction: column; gap: 0.75rem; }
.maint__list li { display: flex; gap: 0.6rem; font-size: 0.9375rem; line-height: 1.45; color: var(--color-text); }
.maint__list p { font-size: 0.875rem; color: var(--color-text-secondary); }
.maint__icon { flex-shrink: 0; margin-top: 0.2rem; color: var(--color-primary); }
.maint__earlier { margin-top: 1.25rem; padding-top: 1rem; border-top: 1px solid var(--color-border); }
.maint__earlier summary { width: fit-content; cursor: pointer; font-size: 0.875rem; font-weight: 600; color: var(--color-primary); }
.maint__past { margin-top: 1rem; }
</style>
