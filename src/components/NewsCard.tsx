import { Article } from "@/data/mockNews";
import Link from "next/link";
import Image from "next/image";

interface NewsCardProps {
    article: Article;
    variant?: "hero" | "simple" | "sidebar";
}

export default function NewsCard({ article, variant = "simple" }: NewsCardProps) {
    if (variant === "hero") {
        return (
            <Link href={`/article/${article.slug}`} className="group relative block w-full h-full overflow-hidden rounded-xl bg-muted">
                <Image
                    src={article.image_url}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white w-full">
                    <div className="mb-3 flex items-center gap-3">
                        <span className="bg-naija-green text-[10px] md:text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            {article.category}
                        </span>
                        {article.hasVideo && (
                            <span className="bg-white/20 backdrop-blur-md p-1 rounded-full">
                                <svg className="w-4 h-4 md:w-5 md:h-5 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                            </span>
                        )}
                    </div>
                    <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-4 group-hover:text-naija-green transition-colors font-sans line-clamp-3 md:line-clamp-none">
                        {article.title}
                    </h2>
                    <div className="flex items-center gap-4 text-xs md:text-sm text-white/70 font-medium overflow-hidden">
                        <span className="truncate">By {article.author}</span>
                        <span>•</span>
                        <span className="shrink-0">{new Date(article.publish_date).toLocaleDateString()}</span>
                    </div>
                </div>
            </Link>
        );
    }

    if (variant === "sidebar") {
        return (
            <Link href={`/article/${article.slug}`} className="group flex gap-4 py-4 border-b border-card-border last:border-0 items-center">
                <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-muted transition-colors">
                    <Image src={article.image_url} alt={article.title} fill className="object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div>
                    <span className="text-[10px] font-black uppercase text-naija-green tracking-widest">{article.category}</span>
                    <h3 className="text-sm font-bold leading-snug group-hover:text-naija-green transition-colors mt-1 line-clamp-2">
                        {article.title}
                    </h3>
                </div>
            </Link>
        );
    }

    return (
        <Link href={`/article/${article.slug}`} className="group block">
            <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-muted transition-colors">
                <Image src={article.image_url} alt={article.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                {article.hasGallery && (
                    <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-md p-1.5 rounded-lg shadow-sm">
                        <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                )}
            </div>
            <span className="text-xs font-bold uppercase text-naija-green tracking-widest block mb-2">{article.category}</span>
            <h3 className="text-lg md:text-xl font-bold leading-tight group-hover:text-naija-green transition-colors mb-2 text-foreground">
                {article.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                {article.summary || article.body}
            </p>
            <div className="text-xs font-medium text-muted-foreground/70">
                {new Date(article.publish_date).toLocaleDateString()}
            </div>
        </Link>
    );
}
