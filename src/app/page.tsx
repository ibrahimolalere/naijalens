import Header from "@/components/Header";
import BreakingNewsTicker from "@/components/BreakingNewsTicker";
import HeroGrid from "@/components/HeroGrid";
import Recommendations from "@/components/Recommendations";
import CategorySection from "@/components/CategorySection";
import Newsletter from "@/components/Newsletter";
import { mockArticles } from "@/data/mockNews";
import { getArticles } from "@/lib/db";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Latest Nigerian News & In-depth Reporting",
  description: "Stay ahead with lens 9. Real-time news, political analysis, and cultural insights from Lagos, Abuja, and across Nigeria.",
};

export default function Home() {
  const categories = ["Politics", "Economy", "Entertainment", "Sports", "Technology", "Infrastructure"];

  // Get real published articles from DB
  const allArticles = getArticles();
  const displayArticles = allArticles.filter(a => a.status === 'published' || a.status === 'edited');

  // Recommendations: Just pick some diverse articles
  const recommendedArticles = displayArticles.slice(3, 10).filter(a => !a.isAI).slice(0, 3);
  const heroArticles = displayArticles.slice(0, 7);

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Header />
      <BreakingNewsTicker />

      {/* 1. Hero Section */}
      <HeroGrid articles={heroArticles} />

      {/* 2. Recommendations Section */}
      <Recommendations articles={recommendedArticles} />

      {/* 3. News Categories Sections */}
      <div className="py-8">
        {categories.map((cat) => {
          const categoryArticles = displayArticles.filter(a => a.category === cat).slice(0, 4);
          return (
            <CategorySection
              key={cat}
              category={cat}
              articles={categoryArticles}
            />
          );
        })}
      </div>

      {/* Newsletter Section */}
      <Newsletter />

      <footer className="bg-background py-12 border-t border-card-border transition-colors">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-black tracking-tighter text-foreground mb-4 uppercase">
            LENS <span className="text-naija-green">9</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">© 2025 lens 9 Media Group. All rights reserved.</p>
          <div className="flex justify-center gap-6 text-sm font-bold text-gray-400 uppercase">
            <a href="#" className="hover:text-naija-green">About</a>
            <a href="#" className="hover:text-naija-green">Contact</a>
            <a href="#" className="hover:text-naija-green">Privacy Policy</a>
            <a href="#" className="hover:text-naija-green">Terms of Service</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
