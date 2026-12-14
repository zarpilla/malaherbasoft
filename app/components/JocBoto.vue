<script setup lang="ts">
import type { Joc } from '~/data/jocs'
defineProps<{ joc: Joc }>()
</script>

<template>
  <a v-if="joc.jugable" class="play" :href="joc.url ?? `/${joc.slug}/?lang=ca`"><svg viewBox="0 0 6 7" aria-hidden="true" shape-rendering="crispEdges"><path d="M0 0h2v1h2v1h2v3h-2v1h-2v1h-2z" fill="currentColor" /></svg>Juga a {{ joc.nom }}</a>
  <span v-else class="soon">Properament</span>
</template>
