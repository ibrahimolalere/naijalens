import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/data/articles.json');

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

export function getArticles(): Article[] {
    try {
        const data = fs.readFileSync(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

export function getArticleById(id: string): Article | undefined {
    return getArticles().find(a => a.id === id);
}

export function saveArticle(article: Article) {
    const articles = getArticles();
    articles.unshift(article);
    fs.writeFileSync(DB_PATH, JSON.stringify(articles, null, 2));
}

export function updateArticle(id: string, updates: Partial<Article>) {
    const articles = getArticles();
    const index = articles.findIndex(a => a.id === id);
    if (index !== -1) {
        articles[index] = { ...articles[index], ...updates };
        fs.writeFileSync(DB_PATH, JSON.stringify(articles, null, 2));
    }
}

export function deleteArticle(id: string) {
    const articles = getArticles();
    const filtered = articles.filter(a => a.id !== id);
    fs.writeFileSync(DB_PATH, JSON.stringify(filtered, null, 2));
}
