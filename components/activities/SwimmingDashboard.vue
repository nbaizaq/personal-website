<template>
  <div v-if="swimming" class="swim space-y-8">
    <header class="flex flex-wrap gap-2">
        <span class="swim-badge">
          <span class="swim-badge-dot" />
          {{ copy.activities }}
        </span>
        <span class="swim-badge">{{ copy.dateRange }}</span>
        <a
          class="swim-badge swim-badge-link"
          href="https://connect.garmin.com/modern/profile/a3bdbec9-8ab7-468f-af97-3bafe3d4c88d"
          target="_blank"
          rel="noopener noreferrer"
        >
          Garmin Connect
          <i class="pi pi-external-link swim-badge-ext" aria-hidden="true" />
        </a>
    </header>

    <section class="swim-card swim-overview-card">
      <div class="px-5 pt-5 pb-4 border-b border-line">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p class="text-sm text-muted">Total distance swam</p>
            <p class="mt-1 font-serif text-5xl font-medium text-ink tabular-nums tracking-tight">
              {{ fmtKmValue(stats.totalKm, 1) }} km
            </p>
            <p class="mt-1 text-sm text-faint">
              {{ copy.metersAcross }} · {{ copy.poolOw }}
            </p>
          </div>
          <p
            v-if="copy.heroSummary"
            class="text-sm text-muted tabular-nums sm:text-right sm:max-w-xs"
          >
            {{ copy.heroSummary }}
          </p>
        </div>
        <div class="mt-4">
          <div class="mb-1.5 flex justify-between text-xs text-faint">
            <span>{{ copy.volumeMilestoneLabel }}</span>
            <span class="tabular-nums">{{ copy.volumeMilestonePct }}</span>
          </div>
          <div class="h-1 bg-line overflow-hidden">
            <div
              class="h-full bg-dusk"
              :style="{ width: `${stats.heroStatBarPct}%` }"
            />
          </div>
        </div>
      </div>

      <div class="p-5">
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-4">
          <div class="min-w-0">
            <p class="text-xs text-faint">Last session</p>
            <p class="mt-1 font-serif text-2xl font-medium text-ink tabular-nums">
              {{ fmtKmValue(stats.lastSessionKm, 1) }} km
            </p>
            <p class="mt-0.5 text-xs text-faint">{{ copy.lastSessionSub }}</p>
          </div>

          <div class="min-w-0">
            <p class="text-xs text-faint">Recent avg</p>
            <p class="mt-1 font-serif text-2xl font-medium text-ink tabular-nums">
              {{ stats.recent5AvgPaceLabel }}
            </p>
            <p class="mt-0.5 text-xs text-faint">{{ copy.recent5AvgDetail }}</p>
          </div>

          <div class="min-w-0">
            <p class="text-xs text-faint">Best</p>
            <p class="mt-1 font-serif text-2xl font-medium text-ink tabular-nums">
              {{ stats.bestPaceLabel }}
            </p>
            <p class="mt-0.5 text-xs text-faint">{{ copy.per100m }}</p>
          </div>

          <div class="min-w-0">
            <p class="flex items-center gap-1 text-xs text-faint">
              Improvement
              <span class="swim-info-tip">
                <button
                  type="button"
                  class="swim-info-btn"
                  :aria-label="copy.improvementDefinition"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" stroke-linecap="round" />
                  </svg>
                </button>
                <span class="swim-info-tip-text" role="tooltip">
                  {{ copy.improvementDefinition }}
                </span>
              </span>
            </p>
            <p class="mt-1 font-serif text-2xl font-medium text-ink tabular-nums">
              {{ fmtSeconds(stats.improvementSec) }}
            </p>
            <p class="mt-0.5 text-xs text-faint">{{ copy.improvementSub }}</p>
          </div>

          <div class="min-w-0">
            <p class="text-xs text-faint">Avg rate</p>
            <p class="mt-1 font-serif text-2xl font-medium text-ink tabular-nums">
              {{ stats.avgHr }}
            </p>
            <p class="mt-0.5 text-xs text-faint">{{ copy.bpmAllSessions }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="swim-card swim-trend-section overflow-visible">
      <div class="p-5">
        <div class="swim-card-header !px-0 !pt-0">
          <div>
            <h2 class="swim-card-title">Pace Improvement Trend</h2>
            <p class="swim-card-desc">{{ copy.paceTrendDesc }}</p>
          </div>
          <span class="swim-tag">{{ copy.trendTag }}</span>
        </div>

        <div class="flex flex-col sm:flex-row items-center gap-6 mb-5">
          <div class="relative w-[100px] h-[100px] shrink-0">
            <svg width="100" height="100" viewBox="0 0 100 100" class="rotate-[-90deg]">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#e6dfd4" stroke-width="8" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="url(#arcGrad)"
                stroke-width="8"
                stroke-dasharray="264"
                :stroke-dashoffset="stats.paceArcOffset"
                stroke-linecap="round"
              />
              <defs>
                <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#1e3a4c" />
                  <stop offset="100%" stop-color="#003764" />
                </linearGradient>
              </defs>
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <span class="font-serif text-lg font-medium text-ink">{{ stats.paceTowardBestPct }}%</span>
              <span class="text-[0.62rem] text-muted uppercase">toward best</span>
            </div>
          </div>

          <div class="flex-1 space-y-2 w-full">
            <div
              v-for="row in paceLegend"
              :key="row.label"
              class="flex items-center gap-2 text-sm"
            >
              <span class="w-2 h-2 rounded-full shrink-0" :style="{ background: row.color }" />
              <span class="text-muted min-w-[52px]">{{ row.label }}</span>
              <span class="font-semibold text-ink tabular-nums">{{ row.value }}</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div class="swim-trend-cell swim-trend-featured">
            <div class="swim-trend-label">Current</div>
            <div class="swim-trend-value">{{ stats.paceCurrent }}</div>
            <p class="swim-trend-detail">{{ copy.lastSwim }}</p>
          </div>
          <div class="swim-trend-cell">
            <div class="swim-trend-label">Start</div>
            <div class="swim-trend-value">{{ stats.paceStart }}</div>
            <p class="swim-trend-detail">{{ copy.linearFitStart }}</p>
          </div>
          <div class="swim-trend-cell">
            <div class="swim-trend-label">Trend</div>
            <div class="swim-trend-value">{{ stats.paceTrend }}</div>
            <p class="swim-trend-detail">{{ copy.linearFitEnd }}</p>
          </div>
          <div class="swim-trend-cell">
            <div class="swim-trend-label">Best</div>
            <div class="swim-trend-value">{{ stats.bestPaceLabel }}</div>
            <p class="swim-trend-detail">{{ copy.personalBest }}</p>
          </div>
          <div class="swim-trend-cell">
            <div class="swim-trend-label flex items-center gap-1">
              Improvement
              <span class="swim-info-tip">
                <button
                  type="button"
                  class="swim-info-btn"
                  :aria-label="copy.improvementDefinition"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" stroke-linecap="round" />
                  </svg>
                </button>
                <span class="swim-info-tip-text" role="tooltip">
                  {{ copy.improvementDefinition }}
                </span>
              </span>
            </div>
            <div class="swim-trend-value">
              {{ fmtSignedSeconds(-stats.improvementSec) }}
            </div>
          </div>
          <div class="swim-trend-cell">
            <div class="swim-trend-label">Trend Rate</div>
            <div class="swim-trend-value">{{ copy.secRate }}</div>
            <p class="swim-trend-detail">{{ copy.trendRateDetail }}</p>
          </div>
        </div>
      </div>
    </section>

    <SwimmingCharts v-if="swimming?.chart" :chart="swimming.chart" />
  </div>
</template>

<script setup lang="ts">
import {
  buildSwimmingCopy,
  fmtKmValue,
  fmtPaceSlash,
  fmtSeconds,
  fmtSignedSeconds,
} from "~/utils/swimming/format";
import type { SwimmingData } from "~/utils/swimming/types";

const { data: swimming } = await useFetch<SwimmingData>("/swimming-data.json");

const stats = computed(() => swimming.value!.stats);
const copy = computed(() => buildSwimmingCopy(stats.value));

const paceLegend = computed(() => [
  { label: "Start", value: fmtPaceSlash(stats.value.paceStart), color: "#c4b49a" },
  { label: "Trend", value: fmtPaceSlash(stats.value.paceTrend), color: "#6d8ea3" },
  { label: "Current", value: fmtPaceSlash(stats.value.paceCurrent), color: "#1e3a4c" },
  { label: "Best", value: fmtPaceSlash(stats.value.paceBest), color: "#003764" },
]);
</script>

<style scoped>
.swim-card {
  background: #faf7f2;
  border: 1px solid #e6dfd4;
  overflow: hidden;
}

.swim-card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
}

.swim-card-title {
  font-family: Fraunces, "Iowan Old Style", Palatino, serif;
  font-weight: 560;
  font-size: 1.45rem;
  letter-spacing: -0.03em;
  color: #1c1915;
}

.swim-card-desc {
  margin-top: 0.25rem;
  font-size: 0.9rem;
  color: #5c564e;
}

.swim-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.7rem;
  border: 1px solid #e6dfd4;
  background: transparent;
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  color: #5c564e;
}

.swim-badge-link {
  text-decoration: none;
  transition: color 160ms ease, border-color 160ms ease;
}

.swim-badge-link:hover {
  color: #1c1915;
  border-color: #1c1915;
}

.swim-badge-icon {
  width: 0.875rem;
  height: 0.875rem;
  flex-shrink: 0;
}

.swim-badge-ext {
  font-size: 0.65rem;
  opacity: 0.6;
}

.swim-badge-dot {
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 999px;
  background: var(--color-accent);
}

.swim-icon {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.swim-tag {
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-accent);
  white-space: nowrap;
}

.swim-trend-cell {
  background: #f3eee4;
  border: 1px solid #e6dfd4;
  padding: 0.9rem;
}

.swim-trend-featured {
  background: #1e3a4c;
  border-color: #1e3a4c;
}

.swim-trend-label {
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #5c564e;
}

.swim-trend-value {
  margin-top: 0.3rem;
  font-family: Fraunces, "Iowan Old Style", Palatino, serif;
  font-size: 1.65rem;
  font-weight: 560;
  letter-spacing: -0.03em;
  color: #1c1915;
}

.swim-trend-featured .swim-trend-label,
.swim-trend-featured .swim-trend-detail,
.swim-trend-featured .swim-trend-value {
  color: #f3eee4;
}

.swim-trend-detail {
  margin-top: 0.3rem;
  font-size: 0.75rem;
  line-height: 1.35;
  color: #5c564e;
}

.swim-info-tip {
  position: relative;
  display: inline-flex;
}

.swim-info-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 0.9rem;
  height: 0.9rem;
  border-radius: 999px;
  color: #8a8378;
}

.swim-info-btn:hover {
  color: #1c1915;
}

.swim-info-btn svg {
  width: 0.75rem;
  height: 0.75rem;
}

.swim-info-tip-text {
  pointer-events: none;
  position: absolute;
  left: 50%;
  bottom: 100%;
  z-index: 10;
  margin-bottom: 0.4rem;
  width: 11rem;
  transform: translateX(-50%);
  border: 1px solid #e6dfd4;
  background: #faf7f2;
  padding: 0.4rem 0.5rem;
  font-size: 0.68rem;
  font-weight: 400;
  letter-spacing: 0;
  text-transform: none;
  line-height: 1.35;
  color: #3f3a33;
  opacity: 0;
  visibility: hidden;
}

.swim-info-tip:hover .swim-info-tip-text,
.swim-info-tip:focus-within .swim-info-tip-text {
  opacity: 1;
  visibility: visible;
}
</style>
