<template>
  <address class="cv-meta">
    <div class="cv-meta-group">
      <span class="cv-meta-label">Contact</span>
      <span class="cv-meta-items">
        <a :href="`mailto:${email}`">
          <i class="pi pi-envelope" aria-hidden="true" />
          <span>{{ email }}</span>
        </a>
        <a href="tel:+996558826282">
          <i class="pi pi-phone" aria-hidden="true" />
          <span>+996 558 826-282</span>
        </a>
        <a href="https://t.me/nbaizaq" target="_blank" rel="noreferrer">
          <i class="pi pi-telegram" aria-hidden="true" />
          <span>@nbaizaq</span>
        </a>
      </span>
    </div>
    <div class="cv-meta-group">
      <span class="cv-meta-label">Location</span>
      <span class="cv-meta-items">
        <a
          href="https://maps.app.goo.gl/uEMk8f14F3XeGpgy5"
          target="_blank"
          rel="noreferrer"
        >
          <i class="pi pi-map-marker" aria-hidden="true" />
          <span>Bishkek, Kyrgyzstan</span>
        </a>
      </span>
    </div>
    <div class="cv-meta-group">
      <span class="cv-meta-label">Links</span>
      <span class="cv-meta-items">
        <a href="https://github.com/nbaizaq" target="_blank" rel="noreferrer">
          <i class="pi pi-github" aria-hidden="true" />
          <span>github.com/nbaizaq</span>
        </a>
        <a
          href="https://www.linkedin.com/in/nbaizaq"
          target="_blank"
          rel="noreferrer"
        >
          <i class="pi pi-linkedin" aria-hidden="true" />
          <span>linkedin.com/in/nbaizaq</span>
        </a>
        <a :href="siteUrl" target="_blank" rel="noreferrer">
          <i class="pi pi-globe" aria-hidden="true" />
          <span>{{ siteHost }}</span>
        </a>
      </span>
    </div>
  </address>
</template>

<script lang="ts" setup>
const config = useRuntimeConfig();
const email = config.public.email;
const siteUrl = config.public.baseUrl;
const siteHost = siteUrl.replace(/^https?:\/\//, "");
</script>

<style scoped>
.cv-meta {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.9fr) minmax(0, 1.2fr);
  gap: 1rem 1.75rem;
  margin: 1.35rem 0 0;
  padding-top: 1rem;
  border-top: 1px solid var(--color-line);
  font-style: normal;
}

.cv-meta-label {
  display: block;
  margin-bottom: 0.35rem;
  font-size: 0.68rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--color-faint);
}

.cv-meta-items {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.15rem;
}

.cv-meta a {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--color-ink-soft);
  font-size: 0.92rem;
  line-height: 1.45;
  text-decoration: none;
}

.cv-meta a i {
  color: var(--color-faint);
  font-size: 0.78rem;
  line-height: 1;
}

.cv-meta a:hover,
.cv-meta a:hover i {
  color: var(--color-accent);
}

@media (max-width: 640px) {
  .cv-meta {
    grid-template-columns: 1fr 1fr;
    gap: 0.9rem 1.25rem;
  }

  .cv-meta-group:first-child {
    grid-column: 1 / -1;
  }
}

@media print {
  .cv-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    column-gap: 0.85rem;
    row-gap: 0.18rem;
    margin: 0.35rem 0 0;
    padding: 0.32rem 0 0;
    border: 0;
    /* border-top: 0.6pt solid black; */
    font-size: 9pt;
    line-height: 1.35;
    color: black;
  }

  .cv-meta-label {
    display: none;
  }

  .cv-meta-group,
  .cv-meta-items {
    display: contents;
  }

  .cv-meta-group:last-child {
    display: flex;
    flex-basis: 100%;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.18rem 0.85rem;
  }

  .cv-meta a,
  .cv-meta a i {
    color: black;
    text-decoration: none;
  }

  .cv-meta a {
    display: inline-flex;
    align-items: center;
    gap: 0.28rem;
    font-size: 9pt;
    line-height: 1.2;
  }

  .cv-meta a i {
    font-size: 8pt;
  }
}
</style>
