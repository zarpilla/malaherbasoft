<script setup lang="ts">
import type { Joc } from '~/data/jocs'
defineProps<{ joc: Joc, primer: boolean }>()
</script>

<template>
  <article class="game" :style="{ '--accent': joc.accent }">
    <div class="shots">
      <img class="px cover" :class="{ suau: !joc.pixel }" :src="joc.captura.src" :alt="joc.captura.alt" :width="joc.captura.w" :height="joc.captura.h" :loading="primer ? undefined : 'lazy'">
      <div class="row">
        <img v-for="im in [joc.portada, joc.captura2]" :key="im.src" class="px" :class="{ suau: !joc.pixel }" :src="im.src" :alt="im.alt" :width="im.w" :height="im.h" loading="lazy">
      </div>
    </div>
    <div>
      <p class="kind">{{ joc.genere }}</p>
      <h2>{{ joc.titol }}</h2>
      <p class="lema">{{ joc.lema }}</p>
      <p class="desc">{{ joc.desc }}</p>
      <dl class="meta">
        <template v-for="[clau, valor] in joc.fitxa" :key="clau"><dt>{{ clau }}</dt><dd>{{ valor }}</dd></template>
      </dl>
      <div class="go">
        <a class="play" :class="{ ghost: !joc.jugable }" :href="`/jocs/${joc.slug}/`">
          <svg viewBox="0 0 7 7" aria-hidden="true" shape-rendering="crispEdges"><path d="M3 0h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v-2h-3v-3h3z" fill="currentColor" /></svg>
          Ves a {{ joc.nom }}
        </a>
        <span v-if="!joc.jugable" class="soon">Properament</span>
      </div>
    </div>
  </article>
</template>
