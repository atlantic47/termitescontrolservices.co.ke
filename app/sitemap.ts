import { MetadataRoute } from 'next';
import { getSortedPostsData } from '@/lib/markdown';
import { products } from '@/lib/products';

const baseUrl = 'https://www.termitescontrolservices.co.ke';

/**
 * Date the site's pages (other than blog posts) last changed in substance.
 * Update it when page content changes, so Google can trust these dates.
 */
const PAGES_UPDATED = new Date('2026-12-10');

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '',
    '/about',
    '/contact',
    '/services',
    '/services/pre-construction-termite-treatment',
    '/services/post-construction-termite-treatment',
    '/services/termite-inspection-services',
    '/services/anti-termite-soil-treatment',
    '/services/commercial-termite-control',
    '/areas',
    '/areas/nairobi',
    '/areas/mombasa',
    '/areas/kisumu',
    '/areas/nakuru',
    '/shop',
    ...products.map((p) => `/shop/${p.slug}`),
    '/blog',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: PAGES_UPDATED,
  }));

  // Blog posts use the date in each post's front matter.
  const posts = getSortedPostsData().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [...pages, ...posts];
}
