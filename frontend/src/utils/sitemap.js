import { routes } from '../config/routes.js'

export function generateSitemap() {
  const baseUrl = 'https://yoursite.com' // Replace with your actual domain
  const currentDate = new Date().toISOString().split('T')[0]
  
  const urls = [
    {
      loc: baseUrl,
      lastmod: currentDate,
      changefreq: 'daily',
      priority: '1.0'
    },
    // Generate URLs for all chapters
    ...Array.from({length: 180}, (_, i) => ({
      loc: `${baseUrl}/read/${i}`,
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: '0.8'
    }))
  ]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`

  return sitemap
}
