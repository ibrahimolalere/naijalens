import { Article } from "@/data/mockNews";
import NewsCard from "./NewsCard";
import HeroCarousel from "./HeroCarousel";

export default function HeroGrid({ articles }: { articles: Article[] }) {
    if (!articles || articles.length === 0) return null;

    // Use first 3 articles for carousel, next 4 for sidebar
    const carouselArticles = articles.slice(0, 3);
    const sideArticles = articles.slice(3, 7);

    return (
        <section className="container mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Main Hero (70%) */}
                <div className="w-full lg:w-[70%] min-h-[350px] md:min-h-[500px]">
                    <HeroCarousel articles={carouselArticles} />
                </div>

                {/* Sidebar (30%) */}
                <div className="lg:w-[30%]">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-baseline gap-3">
                            <div className="h-6 w-1 bg-naija-green rounded-full"></div>
                            <h2 className="text-xl font-black uppercase tracking-tighter text-naija-dark">Latest News</h2>
                        </div>
                    </div>
                    <div className="flex flex-col divide-y divide-card-border">
                        {sideArticles.map((article) => (
                            <NewsCard key={article.id} article={article} variant="sidebar" />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
