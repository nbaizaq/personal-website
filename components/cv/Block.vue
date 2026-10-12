<template>
  <section>
    <h2>{{ props.title }}</h2>
    <div>
      <slot />
    </div>
  </section>
</template>

<script lang="ts" setup>
const props = defineProps<{
  title: string;
}>();
</script>

<style scoped>
h2 {
  margin: 0 0 0.7rem;
  padding-bottom: 0.35rem;
  border-bottom: 1px solid #e6dfd4;
  font-family: Fraunces, "Iowan Old Style", Palatino, serif;
  font-weight: 560;
  font-size: 1.55rem;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: #1c1915;
}

@media print {
  h2 {
    font-family: Lato, sans-serif;
    font-size: 1.05rem;
    font-weight: 700;
    color: black;
    border-color: #ccc;
    letter-spacing: 0;
  }
}
</style>
