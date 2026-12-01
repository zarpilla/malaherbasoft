<!-- La landing d'una aventura: la portada, el contingut propi (slot), la fitxa i els altres jocs. -->
<script setup lang="ts">
import { jocs, type Joc } from '~/data/jocs'
const props = withDefaults(defineProps<{ joc: Joc, bandaFinal?: boolean }>(), { bandaFinal: true })
const altres = jocs.filter((j) => j.slug !== props.joc.slug)
const fitxa = [...props.joc.fitxa, ...(props.joc.fitxaExtra ?? [])]
useHead({ htmlAttrs: { class: 'p-joc' }, script: [{ src: '/joc.js', tagPosition: 'bodyClose' }] })
</script>

<template>
  <div>
  <section class="hero">
    <div class="wrap">
      <h1><img :src="joc.portada.src" width="640" height="360" fetchpriority="high" :alt="joc.titol"></h1>
      <div class="intro">
        <div>
          <p class="lema">{{ joc.lema }}</p>
          <div class="accio">
            <JocBoto :joc="joc" />
            <span class="gratis">{{ joc.jugable ? 'Gratis i al navegador. Sense registre, sense anuncis i sense galetes.' : 'Serà gratis i al navegador, com les altres aventures.' }}</span>
          </div>
        </div>
        <p class="desc">{{ joc.desc }}</p>
      </div>
    </div>
  </section>

  <slot />

  <section :class="{ banda: bandaFinal }">
    <div class="wrap fi">
      <dl class="meta">
        <div v-for="[clau, valor] in fitxa" :key="clau"><dt>{{ clau }}</dt><dd>{{ valor }}</dd></div>
      </dl>
      <JocBoto :joc="joc" />
    </div>
  </section>

  <section class="altres">
    <div class="wrap">
      <h2>Els altres jocs</h2>
      <ul>
        <li v-for="j in altres" :key="j.slug"><a :href="`/jocs/${j.slug}/`"><img :src="j.portada.src" width="640" height="360" loading="lazy" alt="" :style="j.pixel ? undefined : 'image-rendering:auto'">{{ j.nom }}</a></li>
      </ul>
    </div>
  </section>

  <CapturaDialeg />
  </div>
</template>
