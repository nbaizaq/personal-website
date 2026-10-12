<template>
  <div class="site-shell">
    <header class="site-nav print:hidden sticky top-0 z-50">
      <div class="site-nav-inner">
        <NuxtLink to="/" class="site-mark">Nurbek Baizakov</NuxtLink>
        <nav class="site-links" aria-label="Site">
          <NuxtLink to="/" :class="{ 'is-current': isCurrent('/') }">Home</NuxtLink>
          <NuxtLink to="/cv" :class="{ 'is-current': isCurrent('/cv') }">CV</NuxtLink>
          <NuxtLink to="/activities" :class="{ 'is-current': isCurrent('/activities') }">Activities</NuxtLink>
        </nav>
        <nav class="site-social" aria-label="Elsewhere">
          <a
            href="https://www.linkedin.com/in/nbaizaq"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <i class="pi pi-linkedin" aria-hidden="true" />
          </a>
          <a
            href="https://github.com/nbaizaq"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <i class="pi pi-github" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
    <slot />
  </div>
</template>

<script lang="ts" setup>
const route = useRoute();

function isCurrent(path: string) {
  if (path === "/") return route.path === "/";
  return route.path === path || route.path.startsWith(`${path}/`);
}
</script>

<style scoped>
.site-shell {
  min-height: 100vh;
  background: #f3eee4;
  color: #1c1915;
}

.site-nav {
  padding-top: env(safe-area-inset-top, 0px);
  background: rgba(243, 238, 228, 0.88);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(28, 25, 21, 0.08);
}

.site-nav-inner {
  max-width: 72rem;
  margin: 0 auto;
  padding: 0.9rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.site-mark {
  font-family: Fraunces, "Iowan Old Style", Palatino, serif;
  font-weight: 560;
  font-size: 1.05rem;
  letter-spacing: -0.02em;
  color: inherit;
  text-decoration: none;
}

.site-links,
.site-social {
  display: flex;
  align-items: center;
  gap: 1.1rem;
}

.site-links {
  margin-left: auto;
}

.site-nav a {
  font-size: 0.82rem;
  letter-spacing: 0.04em;
  color: #4e483f;
  text-decoration: none;
}

.site-mark {
  font-size: 1.05rem;
  letter-spacing: -0.02em;
  color: #1c1915;
}

.site-links a.is-current {
  color: #1c1915;
  box-shadow: inset 0 -1px 0 var(--color-accent);
}

.site-social a {
  display: inline-flex;
  font-size: 1.05rem;
  line-height: 1;
}

.site-nav a:hover {
  color: #1c1915;
}

@media (max-width: 640px) {
  .site-nav-inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      "mark social"
      "links links";
    align-items: center;
    column-gap: 0.75rem;
    row-gap: 0.4rem;
    padding: 0.7rem 1rem 0.75rem;
  }

  .site-mark {
    grid-area: mark;
  }

  .site-links,
  .site-social {
    gap: 0.9rem;
  }

  .site-links {
    grid-area: links;
    margin-left: 0;
  }

  .site-social {
    grid-area: social;
    margin-left: 0;
    justify-self: end;
  }

  .site-links a,
  .site-social a {
    white-space: nowrap;
  }
}

@media print {
  .site-shell {
    min-height: 0;
    background: white;
    color: black;
  }
}
</style>
