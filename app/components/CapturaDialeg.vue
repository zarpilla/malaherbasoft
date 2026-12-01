<!-- La captura ampliada; l'obren joc.js i verba.js (public/) -->
<template>
  <dialog aria-label="Captura ampliada"><button type="button">Tanca</button><img alt=""></dialog>
</template>

<style>
dialog { border: 0; padding: 0; margin: 0; width: 100vw; height: 100dvh; max-width: none; max-height: none; background: rgb(10 8 16 / .95); }
dialog img { width: 100%; height: 100%; object-fit: contain; cursor: zoom-out; }
dialog button { position: absolute; z-index: 1; top: 12px; right: 12px; font: 600 1rem/1 var(--display); color: var(--night); background: var(--ink); border: 0; padding: 12px 16px; cursor: pointer; }
</style>
