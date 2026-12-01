import type { Joc } from '~/data/jocs'

/** Títol, descripció, imatge per compartir i color de la landing d'un joc. */
export function useJoc(j: Joc, ogDescription = j.lema) {
  useHead({
    title: `${j.titol} · Mala Herba Soft`,
    htmlAttrs: { style: `--accent: ${j.accent}` },
  })
  useSeoMeta({
    description: j.metadesc,
    ogType: 'website',
    ogLocale: 'ca_ES',
    ogSiteName: 'Mala Herba Soft',
    ogTitle: j.titol,
    ogDescription,
    ogUrl: `https://malaherbasoft.cat/jocs/${j.slug}/`,
    ogImage: `https://malaherbasoft.cat/img/${j.slug}/og.jpg`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterCard: 'summary_large_image',
  })
}
