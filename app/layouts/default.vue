<script setup lang="ts">
const route = useRoute()
const canonical = `https://malaherbasoft.cat${route.path.replace(/\/?$/, '/')}`
useHead({ link: [{ rel: 'canonical', href: canonical }] })
</script>

<template>
  <div>
    <Capcalera />
    <main><slot /></main>
    <Peu />
  </div>
</template>
