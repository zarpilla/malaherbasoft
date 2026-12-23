<!-- La landing d'una aventura: la portada, el contingut propi (slot), la fitxa i els altres jocs. -->
<script setup lang="ts">
import type { Joc } from '~/data/jocs'
const props = withDefaults(defineProps<{ joc: Joc, bandaFinal?: boolean, /** La portada a tot l'ample, com a Verba: [1920, 960] */ ample?: [string, string], subtitol?: string }>(), { bandaFinal: true })
const fitxa = [...props.joc.fitxa, ...(props.joc.fitxaExtra ?? [])]
useHead({ htmlAttrs: { class: 'p-joc' }, script: [{ src: '/joc.js', tagPosition: 'bodyClose' }] })
</script>

<template>
  <div>
  <!-- La portada a tot l'ample, com a Verba i Vesper: el nom i el text, i a sota la imatge, que s'hi fon -->
  <section v-if="ample" class="hero ample">
    <div class="wrap">
      <h1>{{ joc.titol }}<small v-if="subtitol">{{ subtitol }}</small></h1>
      <div>
        <p class="lema">{{ joc.lema }}</p>
        <p class="desc">{{ joc.desc }}</p>
        <JocBoto :joc="joc" />
        <span class="gratis">{{ joc.jugable ? 'Gratis i al navegador. Sense registre, sense anuncis i sense galetes.' : 'Serà gratis i al navegador, com les altres aventures.' }}</span>
      </div>
    </div>
    <img :src="ample[0]" :srcset="`${ample[1]} 960w, ${ample[0]} 1920w`" sizes="100vw" width="1920" height="1080" fetchpriority="high" :alt="joc.portada.alt">
  </section>
  <section v-else class="hero">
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

  <AltresJocs :slug="joc.slug" />

  <CapturaDialeg />
  </div>
</template>
