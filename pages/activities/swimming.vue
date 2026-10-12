<template>
  <ActivitiesSwimmingDashboard />
</template>

<script setup lang="ts">
useSeoMeta({
  title: "Swimming",
  description: "Open water and pool swimming stats from Garmin Connect.",
  ogTitle: "Swimming",
  ogDescription: "Open water and pool swimming stats from Garmin Connect.",
  ogUrl: `${useRuntimeConfig().public.baseUrl}/activities/swimming`,
  ogType: "website",
  twitterCard: "summary_large_image",
});
</script>
