/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://dylan-adigbli.dev',
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  exclude: ['/server-sitemap.xml'],
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: ['/api/', '/_next/', '/static/'] },
    ],
    additionalSitemaps: [
      `${process.env.NEXT_PUBLIC_SITE_URL || 'https://dylan-adigbli.dev'}/sitemap.xml`,
    ],
  },
  transform: async (config, path) => {
    const priorityMap = {
      '/': 1.0,
      '/projects': 0.8,
      '/contact': 0.7,
    };

    const changefreqMap = {
      '/': 'weekly',
      '/projects': 'weekly',
      '/contact': 'monthly',
    };

    const priority = priorityMap[path] || 0.5;
    const changefreq = changefreqMap[path] || 'monthly';

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: new Date().toISOString(),
      alternateRefs: config.alternateRefs ?? [],
    };
  },
  additionalPaths: async (config) => [
    {
      loc: '/projects',
      changefreq: 'weekly',
      priority: 0.8,
      lastmod: new Date().toISOString(),
    },
    {
      loc: '/contact',
      changefreq: 'monthly',
      priority: 0.7,
      lastmod: new Date().toISOString(),
    },
  ],
};