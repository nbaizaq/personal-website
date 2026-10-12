<template>
  <div>
    <div class="role">
      <div class="role-main">
        <span class="role-title">{{ props.experience.title }}</span>
        <span class="role-company">{{ props.experience.company }}</span>
      </div>
      <div class="role-dates" :class="{ 'is-present': isPresent }">
        {{ workingPeriod }}
      </div>
    </div>

    <div>
      <ul class="list-disc pl-4" v-if="props.experience.responsibilities">
        <li
          v-for="responsibility in props.experience.responsibilities"
          class="text-sm py-0.5"
        >
          {{ responsibility }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { formatDate } from "@/utils/helpers";
const props = defineProps<{
  experience: CvExperience;
}>();
const workingPeriod = computed(() => {
  return `${formatDate(props.experience.start)} - ${formatDate(
    props.experience.end
  )}`;
});
const isPresent = computed(() => {
  return workingPeriod.value.includes("Present");
});
</script>

<style scoped>
.role {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.35rem 1.25rem;
}

.role-title {
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.35;
}

.role-company {
  color: var(--color-muted);
  font-size: 0.875rem;
}

.role-company::before {
  content: "\2013\00a0";
}

.role-dates {
  flex-shrink: 0;
  font-size: 0.875rem;
  line-height: 1.35;
  color: var(--color-ink-soft);
  white-space: nowrap;
}

.role-dates.is-present {
  color: var(--color-accent);
}

@media (max-width: 640px) {
  .role {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.1rem;
  }

  .role-main {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.05rem;
  }

  .role-company::before {
    content: none;
  }
}

@media print {
  .role {
    flex-direction: row;
    align-items: baseline;
    justify-content: space-between;
  }

  .role-main {
    display: block;
  }

  .role-company::before {
    content: "\2013\00a0";
  }

  .role-dates,
  .role-dates.is-present {
    color: black;
  }
}
</style>
