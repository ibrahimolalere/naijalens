import articles from './articles.json';

export interface Article {
    id: string;
    title: string;
    slug: string;
    body: string;
    category: string;
    region: string;
    author: string;
    image_url: string;
    publish_date: string;
    hasVideo?: boolean;
    hasGallery?: boolean;
    status: 'unreviewed_ai' | 'edited' | 'published' | 'rejected';
    isAI: boolean;
    factCheckWarning?: boolean;
    sourceCredits?: string;
    sourceUrls?: { label: string; url: string }[];
    summary?: string;
}

export const mockArticles: Article[] = (articles as Article[]).filter(a => a.status === 'published');
