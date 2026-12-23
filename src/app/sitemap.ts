import { MetadataRoute } from 'next';
import { getAllDocumentsMeta } from '@/lib/mdx';

const DOMAIN = 'https://www.inanvnpis.com';

export default function sitemap(): MetadataRoute.Sitemap {
  // 1. Articles (Non-draft blog posts)
  const articles = getAllDocumentsMeta('articles');
  const blogEntries: MetadataRoute.Sitemap = articles.map((post: any) => ({
    url: `${DOMAIN}/blog/${post.slug}`,
    lastModified: new Date(post.date || Date.now()),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // 2. Pillars (Non-draft Strategic Solution Pages)
  const pillars = getAllDocumentsMeta('pillars');
  const pillarEntries: MetadataRoute.Sitemap = pillars.map((pillar: any) => ({
    url: `${DOMAIN}/${pillar.slug}`,
    lastModified: new Date(pillar.date || Date.now()),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  // 3. Case Studies (Non-draft Case Studies)
  const caseStudies = getAllDocumentsMeta('case-studies');
  const caseStudyEntries: MetadataRoute.Sitemap = caseStudies.map((cs: any) => ({
    url: `${DOMAIN}/case-studies/${cs.slug}`,
    lastModified: new Date(cs.date || Date.now()),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 4. Real Indexable Core Services, Solutions & Static Pages (Zero stubs/redirects)
  const coreServices = [
    '/in-tampon',
    '/in-lua',
    '/in-ky-thuat-so',
    '/indochina-fdi-printing',
    '/about',
    '/contact',
    '/faq',
    '/industries',
    '/documents',
    '/du-an',
    '/videos',
    '/services',
    '/services/screen-printing-service',
    '/services/color-management',
    '/services/machine-rental',
    '/services/machine-repair',
    '/solutions',
    '/solutions/pad-printing',
    '/solutions/screen-printing',
    '/solutions/industrial-coding',
    '/solutions/uv-single-pass-printing',
    '/solutions/variable-data-printing',
    '/case-studies',
    '/privacy-policy',
    '/terms-of-service',
  ];

  const serviceEntries: MetadataRoute.Sitemap = coreServices.map((path) => ({
    url: `${DOMAIN}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  // 5. Real Indexable Product Categories & Product Pages (Zero thin stubs)
  const productPaths = [
    '/products',
    '/products/consumables',
    '/products/pad-printers',
    '/products/pad-printers/hj',
    '/products/pad-printers/sj',
    '/products/pad-printers/mc',
    '/products/screen-printers',
    '/products/screen-printers/hj',
    '/products/screen-printers/sj',
    '/products/hot-stamping',
    '/products/hot-stamping/sj',
    '/products/uv-printers',
    '/products/cij-ink',
    '/products/tij-ink',
    '/products/industrial-ink',
    '/products/special-inks',
    '/products/printheads',
  ];

  const productEntries: MetadataRoute.Sitemap = productPaths.map((path) => ({
    url: `${DOMAIN}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const allEntries: MetadataRoute.Sitemap = [
    {
      url: `${DOMAIN}`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${DOMAIN}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.85,
    },
    ...serviceEntries,
    ...pillarEntries,
    ...caseStudyEntries,
    ...productEntries,
    ...blogEntries,
  ];

  const seen = new Set<string>();
  return allEntries.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
