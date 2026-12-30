import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { pages } from './src/pages.js'

const site = 'https://vianchen.tech'

// Tells search engines the site is about Vian, and which other profiles are the same person
const person = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: 'Vian Chen',
    url: site + '/',
    description: pages['/'].description,
    affiliation: { '@type': 'CollegeOrUniversity', name: 'The University of Texas at San Antonio' },
    sameAs: [
      'https://www.linkedin.com/in/vian-chen/',
      'https://github.com/Mystery335',
      'https://devpost.com/Mystery335',
    ],
  },
}

const head = (path, { title, description }) => `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${site + path}" />
    <meta property="og:url" content="${site + path}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />${
      path === '/' ? `\n    <script type="application/ld+json">${JSON.stringify(person)}</script>` : ''
    }`

// Writes an HTML file for each page, a 404 page and the sitemap
const writePages = {
  name: 'write-pages',
  apply: 'build',
  generateBundle: {
    order: 'post',
    handler(_, bundle) {
      const template = bundle['index.html'].source
      const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
      const fill = (tags) => template.replace('<!-- page tags -->', () => tags)
      for (const [path, page] of Object.entries(pages)) {
        if (path === '/') bundle['index.html'].source = fill(head(path, page))
        else emit(path.slice(1) + '.html', fill(head(path, page)))
      }
      emit('404.html', fill('<title>Page not found · Vian Chen</title>\n    <meta name="robots" content="noindex" />'))
      const urls = Object.keys(pages).map((path) => `  <url><loc>${site + path}</loc></url>`)
      emit(
        'sitemap.xml',
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
      )
    },
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), writePages],
})
