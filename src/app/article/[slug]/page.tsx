import Header from "@/components/Header";
import BreakingNewsTicker from "@/components/BreakingNewsTicker";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AudioWidget from "@/components/AudioWidget";
import { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import { getArticles } from "@/lib/db";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const articles = getArticles();
    const article = articles.find((a) => a.slug === slug);

    if (!article) return { title: "Article Not Found" };

    return {
        title: article.title,
        description: article.summary || article.body.substring(0, 160) + "...",
        openGraph: {
            title: article.title,
            description: article.summary || article.body.substring(0, 160) + "...",
            type: "article",
            publishedTime: article.publish_date,
            authors: [article.author],
            images: [{ url: article.image_url }],
        },
        twitter: {
            card: "summary_large_image",
            title: article.title,
            description: article.summary || article.body.substring(0, 160) + "...",
            images: [article.image_url],
        }
    };
}

export default async function ArticlePage({ params }: Props) {
    const { slug } = await params;
    const articles = getArticles();
    const article = articles.find((a) => a.slug === slug);

    if (!article) {
        notFound();
    }

    const shareUrl = `https://lens9.com/article/${article.slug}`;
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(article.title + " " + shareUrl)}`;

    // JSON-LD for Search Engines
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "headline": article.title,
        "image": [article.image_url],
        "datePublished": article.publish_date,
        "dateModified": article.publish_date,
        "author": [{
            "@type": "Person",
            "name": article.author,
            "url": `https://lens9.com/author/${article.author.toLowerCase().replace(" ", "-")}`
        }],
        "publisher": {
            "@type": "Organization",
            "name": "lens 9",
            "logo": {
                "@type": "ImageObject",
                "url": "https://lens9.com/logo.png"
            }
        },
        "description": article.summary || article.body.substring(0, 200)
    };

    const publishedArticles = articles.filter(a => a.status === 'published' || a.status === 'edited');

    return (
        <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <BreakingNewsTicker />

            <article className="container mx-auto px-4 py-12 max-w-4xl">
                <div className="flex items-center gap-4 mb-6">
                    <Link href={`/category/${article.category.toLowerCase()}`} className="bg-naija-green text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {article.category}
                    </Link>
                    <span className="text-muted-foreground text-sm font-medium">
                        {new Date(article.publish_date).toLocaleDateString("en-NG", {
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                        })}
                    </span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-8 font-sans">
                    {article.title}
                </h1>

                <div className="flex items-center justify-between py-6 border-y border-card-border mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-muted border border-card-border rounded-full flex items-center justify-center font-bold text-muted-foreground text-xl capitalize">
                            {article.author[0]}
                        </div>
                        <div>
                            <p className="text-sm font-bold">{article.author}</p>
                            <p className="text-xs text-muted-foreground capitalize">{article.region}, Nigeria</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#25D366] text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold hover:bg-opacity-90 transition-all shadow-md"
                        >
                            Share on WhatsApp
                        </a>
                    </div>
                </div>

                <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-12 bg-card border border-card-border shadow-2xl">
                    <Image
                        src={article.image_url}
                        alt={article.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                <AudioWidget text={article.body} title={article.title} />

                <div className="prose prose-lg dark:prose-invert max-w-none font-serif text-foreground/90 leading-relaxed mb-12 prose-headings:font-sans prose-headings:font-black prose-a:text-naija-green prose-hr:border-card-border">
                    <ReactMarkdown>{article.body}</ReactMarkdown>
                    <div className="mt-12 pt-8 border-t border-card-border">
                        <p className="text-sm text-muted-foreground italic tracking-tight">
                            Reporting from {article.region} for Lens 9. This report was synthesized using verified real-world news sources.
                            Transparency is our priority; check the reference block above for primary source data.
                        </p>
                    </div>
                </div>
            </article>

            {/* Footer Related Section */}
            <section className="bg-muted/30 py-16 border-t border-card-border">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h2 className="text-2xl font-black uppercase mb-8">Related Stories</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {publishedArticles.filter(a => a.slug !== slug).slice(0, 2).map((rel) => (
                            <Link key={rel.id} href={`/article/${rel.slug}`} className="group flex gap-4 bg-card p-4 rounded-xl border border-card-border hover:shadow-lg transition-all">
                                <div className="relative w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-background">
                                    <Image src={rel.image_url} alt={rel.title} fill className="object-cover" />
                                </div>
                                <div className="flex-1">
                                    <span className="text-[10px] font-black uppercase text-naija-green block mb-1">{rel.category}</span>
                                    <h3 className="text-sm font-bold leading-tight group-hover:text-naija-green transition-colors">
                                        {rel.title}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
