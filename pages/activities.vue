<template>
  <div class="page">
    <header class="page-head">
      <p class="eyebrow">Activities</p>
      <h1 class="page-title">Swimming</h1>
      <p class="page-lede">Open water and pool, logged from the watch.</p>
    </header>

    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: "Swimming",
  description: "Open water and pool swimming stats from Garmin Connect.",
});
</script>

<style scoped>
.page-head {
  margin-bottom: 2.25rem;
}
</style>
