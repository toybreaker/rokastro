import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import partytown from '@astrojs/partytown'
import sitemap from '@astrojs/sitemap'
import { napiImageService } from '@astrojs/image-napi'

// https://astro.build/config
export default defineConfig({
  output: 'static',
  build: {
    inlineStylesheets: 'always'
  },
  image: {
    // Rust image service. Remove this line to go back to Sharp.
    service: napiImageService(),
    dangerouslyProcessSVG: true
  },
  markdown: {
    drafts: true
  },
  integrations: [
    sitemap(),
    mdx({
      drafts: true
    }),
    partytown({
      // Forward GA's dataLayer.push from the worker to the main thread.
      config: {
        forward: ['dataLayer.push']
      }
    })
  ],
  outDir: './dist',
  site: 'https://rokma.com/',
  base: '/'
})
