<!-- «Els altres jocs», al final de cada landing: tots menys el de la pàgina -->
<script setup lang="ts">
import { jocs } from '~/data/jocs'
const props = defineProps<{ slug: string }>()
const altres = jocs.filter((j) => j.slug !== props.slug)
</script>

<template>
  <section class="altres">
    <div class="wrap">
      <h2>Els altres jocs</h2>
      <ul>
        <li v-for="j in altres" :key="j.slug"><a :href="`/jocs/${j.slug}/`"><img :src="j.portada.src" width="640" height="360" loading="lazy" alt="" :style="j.pixel ? undefined : 'image-rendering:auto'">{{ j.nom }}</a></li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
h2 { font-size: 1.5rem; }
ul { list-style: none; padding: 0; margin: 24px 0 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px 12px; }
a { display: block; text-decoration: none; font: 500 1rem/1.25 var(--display); }
img { border: 2px solid var(--line); margin-bottom: 8px; aspect-ratio: 16/9; object-fit: cover; }
a:hover img { border-color: var(--ink); }
@media (max-width: 760px) { ul { grid-template-columns: 1fr 1fr; } }
</style>
