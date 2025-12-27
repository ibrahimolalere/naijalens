import { Article } from "@/data/mockNews";
import NewsCard from "./NewsCard";

interface RecommendationsProps {
    articles: Article[];
}

export default function Recommendations({ articles }: RecommendationsProps) {
    return (
        <section className="bg-gray-50/50 dark:bg-card/20 py-12 transition-colors">
            <div className="container mx-auto px-4">
                <div className="flex items-center gap-4 mb-8">
                    <h2 className="text-2xl font-black uppercase tracking-tight text-naija-dark">Recommended For You</h2>
                    <div className="flex-1 h-px bg-card-border"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8">
                    {articles.map((article) => (
                        <div key={article.id} className="bg-card p-4 rounded-2xl shadow-sm border border-card-border hover:shadow-md transition-all">
                            <NewsCard article={article} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
