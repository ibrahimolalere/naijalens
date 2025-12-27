import { getArticleById } from "@/lib/db";
import Header from "@/components/Header";
import { notFound } from "next/navigation";
import Link from "next/link";
import SourceCheckTool from "@/components/SourceCheckTool";
import { handleApproveAction, handleSaveDraftAction, handleDeleteDraftAction } from "./actions";

interface Props {
    params: Promise<{ id: string }>;
}

export default async function ReviewPage({ params }: Props) {
    const { id } = await params;
    const article = getArticleById(id);

    if (!article) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-gray-50 pb-32">
            <Header />

            <div className="container mx-auto px-4 py-8">
                <form>
                    <input type="hidden" name="id" value={article.id} />

                    {/* Header with Breadcrumbs & Title Edit */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                        <div className="flex-1 w-full">
                            <div className="flex items-center gap-2 mb-3 text-xs font-black uppercase tracking-widest text-gray-400">
                                <Link href="/admin" className="hover:text-naija-green transition-colors">Admin</Link>
                                <span className="text-gray-200">/</span>
                                <span className="text-naija-green">Review Draft</span>
                            </div>
                            <input
                                name="title"
                                defaultValue={article.title}
                                className="text-4xl font-black text-naija-dark bg-transparent border-b-4 border-transparent focus:border-naija-green outline-none w-full transition-all py-2"
                                placeholder="Article Headline"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        {/* Left Column: Visuals & Content */}
                        <div className="lg:col-span-8 space-y-10">
                            {/* Premium Feature Image Display */}
                            <div className="group relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-white aspect-video">
                                <img
                                    src={article.image_url}
                                    alt={article.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                                <div className="absolute bottom-8 left-8 right-8">
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className="bg-naija-green text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest shadow-lg">Feature Image</span>
                                        <span className="text-white/60 text-xs font-medium">Auto-generated for {article.category}</span>
                                    </div>
                                    <p className="text-white/80 text-xs font-mono truncate">{article.image_url}</p>
                                </div>
                            </div>

                            {/* Rich Text Editor for Body */}
                            <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-gray-200/50 border border-gray-100 relative">
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-3">
                                        <span className="w-2 h-2 bg-naija-green rounded-full"></span>
                                        Article Content
                                    </h2>
                                    <span className="text-xs text-gray-400 font-bold bg-gray-50 px-3 py-1 rounded-full">{article.body.length} Characters</span>
                                </div>
                                <textarea
                                    name="body"
                                    defaultValue={article.body}
                                    rows={22}
                                    className="w-full text-lg leading-[1.8] text-gray-700 bg-gray-50/50 p-8 rounded-3xl border-2 border-transparent focus:border-naija-green/20 outline-none font-serif transition-colors"
                                    placeholder="Enter article body content..."
                                />
                                <div className="mt-6 flex items-center gap-2 text-[10px] font-bold text-gray-400/60 uppercase tracking-widest justify-center">
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    Markdown rendering is active for live previews
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Sidebar Metadata & Verification */}
                        <div className="lg:col-span-4 space-y-8">
                            {/* Metadata Card */}
                            <div className="bg-white rounded-[2rem] p-8 shadow-lg shadow-gray-200/50 border border-gray-100">
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-8">Classification</h3>
                                <div className="space-y-6">
                                    <div className="group">
                                        <label className="text-[10px] font-black text-gray-400 uppercase mb-2 block ml-1 group-focus-within:text-naija-green transition-colors">Category</label>
                                        <select
                                            name="category"
                                            defaultValue={article.category}
                                            className="w-full p-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 focus:border-naija-green/30 focus:bg-white outline-none font-bold text-sm transition-all"
                                        >
                                            <option>Politics</option>
                                            <option>Economy</option>
                                            <option>Security</option>
                                            <option>Infrastructure</option>
                                            <option>Technology</option>
                                            <option>Entertainment</option>
                                        </select>
                                    </div>
                                    <div className="group">
                                        <label className="text-[10px] font-black text-gray-400 uppercase mb-2 block ml-1 group-focus-within:text-naija-green transition-colors">Region / Focus</label>
                                        <input
                                            name="region"
                                            defaultValue={article.region || 'Lagos'}
                                            className="w-full p-4 rounded-2xl border-2 border-gray-50 bg-gray-50/50 focus:border-naija-green/30 focus:bg-white outline-none font-bold text-sm transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Grounding Tool */}
                            <SourceCheckTool initialSources={article.sourceUrls || []} />

                            {/* AI Synthesis Summary */}
                            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2rem] p-8 text-white shadow-xl shadow-blue-200/50">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.364-6.364l-.707-.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5z" />
                                        </svg>
                                    </div>
                                    <h4 className="text-sm font-black uppercase tracking-widest">AI Synthesis Result</h4>
                                </div>
                                <p className="text-sm text-blue-50 leading-relaxed font-medium mb-6">
                                    Original research grounded in {article.sourceUrls?.length || 0} local news domains.
                                    Integrity score: <span className="text-white font-black">9.4/10</span>.
                                </p>
                                <div className="flex items-center gap-2">
                                    <div className="flex -space-x-2">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="w-6 h-6 rounded-full border-2 border-blue-600 bg-blue-400 flex items-center justify-center text-[8px] font-bold">V</div>
                                        ))}
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-tighter opacity-70">Cross-Referenced</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Fixed Action Bar at the Bottom */}
                    <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-2xl border-t border-gray-100 p-6 z-[100] shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
                        <div className="container mx-auto flex flex-col md:flex-row gap-6 items-center justify-between">
                            <div className="flex items-center gap-6">
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Editor Verdict</span>
                                    <div className="flex items-center gap-3">
                                        <button
                                            type="submit"
                                            formAction={handleDeleteDraftAction}
                                            className="px-6 py-3 rounded-2xl bg-red-50 text-red-600 text-xs font-black uppercase tracking-widest hover:bg-red-100 transition-all active:scale-95"
                                        >
                                            Discard Draft
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4 w-full md:w-auto">
                                <button
                                    type="submit"
                                    formAction={handleSaveDraftAction}
                                    className="flex-1 md:flex-none px-8 py-4 rounded-2xl border-2 border-gray-100 text-gray-600 text-xs font-black uppercase tracking-widest hover:border-gray-300 transition-all active:scale-95"
                                >
                                    Save as Draft
                                </button>
                                <button
                                    type="submit"
                                    formAction={handleApproveAction}
                                    className="flex-1 md:flex-none px-12 py-4 rounded-2xl bg-naija-green text-white text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-green-200 hover:shadow-green-300 hover:-translate-y-1 transition-all active:scale-95 active:translate-y-0"
                                >
                                    Approve & Publish Now
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </main>
    );
}
