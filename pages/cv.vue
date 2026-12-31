<template>
  <div class="page">
    <div class="cv-doc">

    <header class="cv-head print:hidden">
      <div class="flex items-center justify-between">
        <p class="eyebrow">Curriculum vitae</p>
        <ClientOnly>
          <div class="cv-tools print:hidden" v-if="supportsPrint">
            <a href="/cv-data.json">JSON</a>
            <button type="button" @click="onPrint">Print</button>
          </div>
        </ClientOnly>
      </div>
      <div class="cv-head-row">
        <h1 class="page-title">Nurbek Baizakov</h1>
        <p class="cv-role">Senior Software Developer</p>
      </div>
    </header>
    <div class="cv-print-head">
      <div class="flex items-baseline justify-between">
        <div class="font-medium text-4xl">Nurbek Baizakov</div>
        <div class="font-medium text-2xl">Senior Software Developer</div>
      </div>
      <hr class="my-2 print:my-1 text-line" />
    </div>
    <div class="flex flex-col gap-6 print:gap-2">
      <CvAddress />
      <CvBlock title="Summary" class="leading-6 text-sm text-ink-soft print:text-black">
        {{ professionalSummary }}
      </CvBlock>
      <CvBlock title="Skills" class="print:hidden">
        <div class="text-sm space-y-1">
          <div v-for="(value, key) in skills" :key="key">
            <span class="mr-2 font-bold">{{ value.name }}:</span>
            <span>{{ value.technologies.join(", ") }}</span>
          </div>
        </div>
      </CvBlock>
      <CvBlock title="Experience">
        <div class="flex flex-col gap-6 print:gap-1">
          <CvExperienceItem
            v-for="experience in experiences"
            :key="experience.title"
            :experience="experience"
          />
        </div>
      </CvBlock>
      <CvBlock title="Education">
        <CvEducation :education="education" />
      </CvBlock>
      <CvBlock title="Awards" class="print:hidden">
        <div class="flex flex-col gap-4">
          <div v-for="award in awards.slice(0, 3)" :key="award.award">
            <div>{{ award.award }}</div>
            <div class="flex items-center gap-2">
              <div class="text-muted text-sm inline-block">
                {{ award.dates.map(formatDate).join(" - ") }}
              </div>
              <span class="text-muted text-xs">•</span>
              <div class="text-muted text-sm inline-block">
                {{ award.location }}
              </div>
            </div>
          </div>
          <div
            v-for="award in awards.slice(3)"
            :key="award.award"
            class="print:block"
            :class="showMoreAwards ? 'block' : 'hidden'"
          >
            <div class="text-xs text-muted">
              {{ award.dates.map(formatDate).join(" - ") }}
            </div>
            <div>{{ award.award }}</div>
            <div class="text-sm text-ink-soft">
              {{ award.location }}
            </div>
          </div>
          <div class="flex justify-center print:hidden" v-if="!showMoreAwards">
            <button
              @click="onShowMoreAwards"
              class="btn"
            >
              More <i class="pi pi-chevron-down"></i>
            </button>
          </div>
        </div>
      </CvBlock>
    </div>
    </div>
  </div>
</template>

<style scoped>
.cv-doc {
  max-width: 46rem;
}

.cv-head {
  margin-bottom: 2.75rem;
}

.cv-head-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
}

.cv-role {
  margin: 0;
  font-family: Fraunces, "Iowan Old Style", Palatino, serif;
  font-style: italic;
  font-size: 1.35rem;
  color: #5c564e;
}

.cv-tools {
  display: flex;
  justify-content: flex-end;
  gap: 0.85rem;
  margin: 0 0 0.35rem;
}

.cv-tools a,
.cv-tools button {
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8a8378;
  text-decoration: none;
  cursor: pointer;
}

.cv-tools a:hover,
.cv-tools button:hover {
  color: #1c1915;
}

.cv-print-head {
  display: none;
}

@media print {
  .cv-doc {
    max-width: none;
  }

  .cv-print-head {
    display: block;
  }
}
</style>

<script lang="ts" setup>
import {
  professionalSummary,
  experiences,
  education,
  awards,
  skills,
} from "~/assets/data/cv-data";

useHead({
  title: "CV",
});

const supportsPrint = computed(() => {
  if (useNuxtApp().ssrContext) return false;
  return window.print !== undefined;
});

function onPrint() {
  window.print();
}

// #region Awards
const showMoreAwards = ref(false);

function onShowMoreAwards() {
  showMoreAwards.value = !showMoreAwards.value;
}
// #endregion
</script>
