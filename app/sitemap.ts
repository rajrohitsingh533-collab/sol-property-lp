import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://sol-levante.example.com';
  return [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/thank-you`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.2 },
  ];
}
