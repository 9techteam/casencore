import type { MetadataRoute } from 'next';
import { products } from './products/catalog';

const baseUrl = 'https://casencore.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/builds`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/pc-builder`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/products`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/business`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/consultation`, changeFrequency: 'monthly', priority: 0.8 },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
