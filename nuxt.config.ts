import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { jocs } from './app/data/jocs'

// Les imatges de public/img no canvien de nom quan es refan: a l'HTML generat se'ls afegeix `?v=` amb un tros del hash
// del contingut, perquè el navegador (i WhatsApp) les torni a baixar quan canvien. El codi continua escrivint `/img/…`.
const versions = new Map<string, string>()
function versio(cami: string) {
  if (!versions.has(cami)) {
    // Una imatge que no hi és fa fallar la generació: seria un enllaç trencat a la web
    const dades = readFileSync(new URL(`./public${cami}`, import.meta.url))
    versions.set(cami, createHash('sha256').update(dades).digest('hex').slice(0, 10))
  }
  return versions.get(cami)!
}
const IMATGE = /((?:https:\/\/malaherbasoft\.cat)?)(\/img\/[\w./-]+\.(?:webp|png|jpe?g|gif|svg))(?![\w?])/g

// Dades del titular per a l'avís legal (.env en local, secrets a GitHub Actions). Només es fan servir en generar la web.
const legal = {
  titular: process.env.LEGAL_TITULAR || '',
  nif: process.env.LEGAL_NIF || '',
  domicili: process.env.LEGAL_DOMICILI || '',
  correu: process.env.LEGAL_CORREU || '',
}
const falten = Object.entries(legal).filter(([, v]) => !v).map(([k]) => `LEGAL_${k.toUpperCase()}`)
// La LSSI obliga a publicar-les: a la CI no es genera mai una web sense.
if (falten.length && process.env.CI) throw new Error(`Falten variables per a l'avís legal: ${falten.join(', ')}`)
for (const k of Object.keys(legal) as (keyof typeof legal)[]) legal[k] ||= `[${k}]`

// Adreces antigues (acabades en .html) → noves
const antigues = Object.fromEntries([
  ['/avis-legal.html', '/avis-legal/'],
  ...jocs.map((j) => [`/${j.slug}.html`, `/jocs/${j.slug}/`]),
  ['/jocs', '/#jocs'],
  // Cota 90 es deia Resclosa 90 fins al 2026-12-20: la carpeta del joc d'abans ara només hi porta
  ['/resclosa-90', '/cota-90/'],
  ['/resclosa-90.html', '/jocs/cota-90/'],
  ['/jocs/resclosa-90', '/jocs/cota-90/'],
].map(([de, a]) => [de, { redirect: a }]))

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  telemetry: false,
  devtools: { enabled: false },
  css: ['~/assets/css/base.css'],
  // Pàgines estàtiques sense el JavaScript de Vue: els únics scripts són els de public/ (visites.js, a totes, i els de cada pàgina)
  features: { noScripts: 'all' },
  experimental: { payloadExtraction: false, appManifest: false },
  runtimeConfig: { legal },
  routeRules: antigues,
  nitro: {
    prerender: {
      // Sense seguir enllaços: /ni-un-ou/ i companyia són els jocs, que es publiquen des d'un altre repositori
      crawlLinks: false,
      failOnError: true,
      routes: ['/', '/avis-legal', ...jocs.map((j) => `/jocs/${j.slug}`), ...Object.keys(antigues)],
      ignore: ['/200.html', '/404.html'],
    },
    hooks: {
      'prerender:generate'(route) {
        if (typeof route.contents === 'string' && route.fileName?.endsWith('.html')) {
          route.contents = route.contents.replace(IMATGE, (_, origen, cami) => `${origen}${cami}?v=${versio(cami)}`)
        }
      },
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ca' },
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preload', href: '/fonts/pixelify-sans.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/fonts/atkinson-400.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'stylesheet', href: '/fonts/fonts.css' },
      ],
    },
  },
})
