import { MetadataRoute } from 'next';
import { mockArticles } from '@/data/mockNews';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://lens9.com';

    const articleEntries: MetadataRoute.Sitemap = mockArticles.map((article) => ({
        url: `${baseUrl}/article/${article.slug}`,
        lastModified: new Date(article.publish_date),
        changeFrequency: 'monthly',
        priority: 0.7,
    }));

    const categoryEntries: MetadataRoute.Sitemap = ['politics', 'economy', 'entertainment', 'sports', 'technology', 'infrastructure'].map(
        (category) => ({
            url: `${baseUrl}/category/${category}`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.8,
        })
    );

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        ...categoryEntries,
        ...articleEntries,
    ];
}
