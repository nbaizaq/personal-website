<template>
  <div class="page home">
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Software developer</p>
        <h1>
          Nurbek
          <span>Baizakov</span>
        </h1>
        <p class="lede">
          I have been building software for the past
          <em>{{ years }} years</em> — starting in machine learning, then
          backend, and now the frontend. The work I care about is user-centric,
          and the problems worth solving are rarely the obvious ones.
        </p>
        <div class="actions">
          <NuxtLink to="/cv" class="btn">Read the CV</NuxtLink>
          <a class="mail" :href="`mailto:${email}`">{{ email }}</a>
        </div>
      </div>

      <figure class="portrait">
        <NuxtImg
          src="/home-me-new.jpeg"
          alt="Nurbek Baizakov smiling by a lake at sunset"
          width="704"
          height="704"
          sizes="264px 900:352px"
          densities="x1 x2"
          format="webp"
          quality="75"
          loading="eager"
          preload
          fetchpriority="high"
          class="portrait-img"
        />
        <figcaption>
          <span>{{ currentRole.title }}</span>
        </figcaption>
      </figure>
    </section>

    <section class="facts" aria-label="At a glance">
      <div>
        <strong>{{ years }}</strong>
        <span>years in software, since {{ startYearOfWorking }}</span>
      </div>
      <div>
        <strong>Now</strong>
        <span>{{ currentRole.title }} at {{ currentRole.company }}</span>
      </div>
      <div>
        <strong>Focus</strong>
        <span>Vue, React, design systems, and the feel of a product</span>
      </div>
    </section>

    <section class="lower">
      <div class="essay">
        <p>
          My main focus is on building products and experiences people actually
          want to use. I like projects that leave someone’s day a little better,
          especially when the way there is not a straight line.
        </p>
        <p>
          Interested in working together? Write to
          <a :href="`mailto:${email}`">me</a>.
        </p>
      </div>

      <nav class="paths" aria-label="Explore">
        <NuxtLink to="/cv" class="path">
          <span class="path-title">Curriculum vitae</span>
          <span class="path-desc">Roles, stack, education, and the work so far.</span>
          <span class="path-go" aria-hidden="true">→</span>
        </NuxtLink>
        <NuxtLink to="/activities/swimming" class="path">
          <span class="path-title">Swimming</span>
          <span class="path-desc">Open water and pool, logged from the watch.</span>
          <span class="path-go" aria-hidden="true">→</span>
        </NuxtLink>
      </nav>
    </section>

    <section class="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <a
        v-for="project in projects"
        :key="project.url"
        :href="project.url"
        target="_blank"
        rel="noopener"
        class="path"
      >
        <span class="path-title">{{ project.name }}</span>
        <span class="path-desc">{{ project.description }}</span>
        <span class="path-go" aria-hidden="true">→</span>
      </a>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { experiences } from "~/assets/data/cv-data";

const startYearOfWorking = 2019;
const years = new Date().getFullYear() - startYearOfWorking;
const email = useRuntimeConfig().public.email;
const currentRole = experiences[0];

const projects = [
  {
    name: "bilimot.kg",
    url: "https://bilimot.kg",
    description:
      "Online prep in Kyrgyz for the ORT, Kyrgyzstan’s university entrance exam: video lessons, practice tests, and mock exams.",
  },
];

useSeoMeta({
  description:
    "Nurbek Baizakov is a software developer building user-centric products. CV, work, and swimming.",
});
</script>

<style scoped>
.hero {
  display: grid;
  gap: 2.5rem;
  align-items: end;
}

h1 {
  margin: 0;
  font-family: Fraunces, "Iowan Old Style", Palatino, serif;
  font-weight: 460;
  font-size: clamp(3.4rem, 8vw, 6.4rem);
  line-height: 0.88;
  letter-spacing: -0.035em;
  color: #1c1915;
}

h1 span {
  display: block;
  font-style: italic;
  font-weight: 460;
}

.lede {
  max-width: 34rem;
  margin: 1.6rem 0 0;
  font-size: 1.125rem;
  line-height: 1.65;
  color: #3f3a33;
}

.lede em {
  font-style: italic;
  font-family: Fraunces, "Iowan Old Style", Palatino, serif;
  font-weight: 560;
  color: #1c1915;
  white-space: nowrap;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem 1.75rem;
  margin-top: 2rem;
}

.mail {
  color: #1c1915;
  text-underline-offset: 0.28em;
  text-decoration-thickness: 1px;
}

.mail:hover {
  color: var(--color-accent);
}

.portrait {
  margin: 0;
  width: min(70%, 16.5rem);
  background: #1e3a4c;
  padding-right: 0.55rem;
}

.portrait-img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
}

figcaption {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem 1.25rem;
  flex-wrap: wrap;
  padding: 0.7rem 0.15rem 0.45rem 0.85rem;
  color: #f4efe6;
  font-size: 0.78rem;
  letter-spacing: 0.045em;
}

.facts {
  display: grid;
  gap: 1.25rem;
  margin-top: 3.5rem;
  padding: 1.5rem 0;
  border-top: 1px solid rgba(28, 25, 21, 0.12);
  border-bottom: 1px solid rgba(28, 25, 21, 0.12);
}

.facts strong {
  display: block;
  font-family: Fraunces, "Iowan Old Style", Palatino, serif;
  font-weight: 560;
  font-size: 1.65rem;
  letter-spacing: -0.03em;
  line-height: 1;
}

.facts span {
  display: block;
  margin-top: 0.45rem;
  color: #5c564e;
  font-size: 0.95rem;
  line-height: 1.4;
}

.lower {
  display: grid;
  gap: 2.5rem;
  margin-top: 3rem;
}

.essay p {
  max-width: 38rem;
  margin: 0;
  font-size: 1.2rem;
  line-height: 1.7;
  color: #2c2823;
}

.essay p + p {
  margin-top: 1rem;
}

.essay a {
  color: #1c1915;
  text-underline-offset: 0.22em;
}

.essay a:hover {
  color: var(--color-accent);
}

.projects {
  margin-top: 3.5rem;
}

.projects h2 {
  margin: 0 0 1rem;
  font-family: Fraunces, "Iowan Old Style", Palatino, serif;
  font-weight: 560;
  font-size: 2rem;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.paths {
  display: grid;
  gap: 0;
  align-self: start;
}

.path {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-rows: auto auto;
  column-gap: 1rem;
  padding: 1.15rem 0;
  border-top: 1px solid rgba(28, 25, 21, 0.12);
  text-decoration: none;
  color: inherit;
}

.path:last-child {
  border-bottom: 1px solid rgba(28, 25, 21, 0.12);
}

.path-title {
  font-family: Fraunces, "Iowan Old Style", Palatino, serif;
  font-size: 1.55rem;
  font-weight: 560;
  letter-spacing: -0.03em;
}

.path-desc {
  grid-column: 1;
  margin-top: 0.25rem;
  color: #5c564e;
  font-size: 0.95rem;
}

.path-go {
  grid-row: 1 / span 2;
  grid-column: 2;
  align-self: center;
  font-size: 1.35rem;
  transition: transform 180ms ease;
}

.path:hover .path-title {
  color: var(--color-accent);
}

.path:hover .path-go {
  transform: translateX(0.3rem);
}

@media (min-width: 900px) {
  .hero {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 4.5rem;
    align-items: center;
  }

  .portrait {
    width: 22rem;
  }

  .facts {
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    margin-top: 4.5rem;
    padding: 1.75rem 0;
  }

  .lower {
    grid-template-columns: minmax(0, 1.15fr) minmax(16rem, 0.85fr);
    gap: 4rem;
    margin-top: 3.5rem;
    align-items: start;
  }
}

@media (prefers-reduced-motion: reduce) {
  .path-go {
    transition: none;
  }
}
</style>
