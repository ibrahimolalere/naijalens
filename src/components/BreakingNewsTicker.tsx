"use client";

import { mockArticles } from "@/data/mockNews";
import Link from "next/link";

export default function BreakingNewsTicker() {
    const latestNews = mockArticles.slice(0, 3);

    return (
        <div className="bg-background text-foreground py-2 overflow-hidden border-b border-card-border transition-colors">
            <div className="container mx-auto px-4 flex items-center gap-4">
                <span className="bg-red-600 text-[10px] font-black uppercase px-2 py-0.5 rounded shrink-0 animate-pulse">
                    Breaking
                </span>
                <div className="flex-1 whitespace-nowrap overflow-hidden relative">
                    <div className="flex animate-marquee gap-12 text-sm font-medium">
                        {latestNews.map((article) => (
                            <Link key={article.id} href={`/article/${article.slug}`} className="hover:text-naija-green transition-colors">
                                {article.title}
                            </Link>
                        ))}
                        {/* Duplicate for seamless loop */}
                        {latestNews.map((article) => (
                            <Link key={`dup-${article.id}`} href={`/article/${article.slug}`} className="hover:text-naija-green transition-colors">
                                {article.title}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
