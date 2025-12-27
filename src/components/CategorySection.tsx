import { Article } from "@/data/mockNews";
import NewsCard from "./NewsCard";
import Link from "next/link";

interface CategorySectionProps {
    category: string;
    articles: Article[];
}

export default function CategorySection({ category, articles }: CategorySectionProps) {
    if (articles.length === 0) return null;

    return (
        <section className="py-12 border-t border-card-border last:border-b-0 transition-colors">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black uppercase tracking-tight text-naija-dark border-l-4 border-naija-green pl-4">
                        {category}
                    </h2>
                    <Link
                        href={`/category/${category.toLowerCase()}`}
                        className="text-sm font-bold text-naija-green hover:underline flex items-center gap-1 group"
                    >
                        View All
                        <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {articles.slice(0, 4).map((article) => (
                        <NewsCard key={article.id} article={article} />
                    ))}
                </div>
            </div>
        </section>
    );
}
