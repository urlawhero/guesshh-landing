import { MetadataRoute } from 'next'

// A crawler follows only the most specific group that names it, so every group
// repeats the disallow list. /cdn-cgi/ holds Cloudflare's email-protection links,
// which return 404 and showed up in Search Console.
const disallow = ['/api/', '/cdn-cgi/']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow,
      },
      { userAgent: 'GPTBot', allow: '/', disallow },
      { userAgent: 'ClaudeBot', allow: '/', disallow },
      { userAgent: 'PerplexityBot', allow: '/', disallow },
      { userAgent: 'Googlebot', allow: '/', disallow },
      { userAgent: 'Bingbot', allow: '/', disallow },
    ],
    sitemap: 'https://guesshh.com/sitemap.xml',
  }
}
