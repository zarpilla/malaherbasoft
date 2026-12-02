<script setup lang="ts">
import type { Joc } from '~/data/jocs'
const props = defineProps<{ joc: Joc, primer: boolean }>()
const url = computed(() => `/jocs/${props.joc.slug}/`)
</script>

<template>
  <article class="game" :style="{ '--accent': joc.accent }">
    <div class="shots">
      <a :href="url" tabindex="-1"><img class="px cover" :class="{ suau: !joc.pixel }" :src="joc.captura.src" :alt="joc.captura.alt" :width="joc.captura.w" :height="joc.captura.h" :loading="primer ? undefined : 'lazy'"></a>
      <div class="row">
        <a v-for="im in [joc.portada, joc.captura2]" :key="im.src" :href="url" tabindex="-1"><img class="px" :class="{ suau: !joc.pixel }" :src="im.src" :alt="im.alt" :width="im.w" :height="im.h" loading="lazy"></a>
      </div>
    </div>
    <div>
      <p class="kind">{{ joc.genere }}</p>
      <h2><a :href="url">{{ joc.titol }}</a></h2>
      <p class="lema">{{ joc.lema }}</p>
      <p class="desc">{{ joc.desc }}</p>
      <dl class="meta">
        <template v-for="[clau, valor] in joc.fitxa" :key="clau"><dt>{{ clau }}</dt><dd>{{ valor }}</dd></template>
      </dl>
      <div class="go">
        <a class="play" :class="{ ghost: !joc.jugable }" :href="url">
          <svg viewBox="0 0 7 7" aria-hidden="true" shape-rendering="crispEdges"><path d="M3 0h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v-2h-3v-3h3z" fill="currentColor" /></svg>
          Ves a {{ joc.nom }}
        </a>
        <span v-if="!joc.jugable" class="soon">Properament</span>
      </div>
    </div>
  </article>
</template>
