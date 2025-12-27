import Header from "@/components/Header";
import BreakingNewsTicker from "@/components/BreakingNewsTicker";
import NewsCard from "@/components/NewsCard";
import { mockArticles } from "@/data/mockNews";

export default async function StatePage({ params }: { params: Promise<{ state: string }> }) {
    const { state } = await params;
    const filteredArticles = mockArticles.filter(
        (a) => a.region.toLowerCase() === state.toLowerCase()
    );

    return (
        <main className="min-h-screen bg-white">
            <Header />
            <BreakingNewsTicker />

            <div className="container mx-auto px-4 py-12">
                <h1 className="text-4xl font-black uppercase mb-10 text-naija-dark">
                    News from <span className="text-naija-green">{state}</span>
                </h1>

                {filteredArticles.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredArticles.map((article) => (
                            <NewsCard key={article.id} article={article} />
                        ))}
                    </div>
                ) : (
                    <div className="py-20 text-center text-gray-400 font-bold uppercase">
                        No articles found for this state yet. Stay tuned.
                    </div>
                )}
            </div>
        </main>
    );
}
