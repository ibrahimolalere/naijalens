import { getArticles, updateArticle, deleteArticle } from "@/lib/db";
import Link from "next/link";
import Header from "@/components/Header";
import { handleScanAction, handleQuickPostAction, handleRejectAction } from "./admin-actions";

export default function AdminDashboard() {
    const allArticles = getArticles();
    const publishedArticles = allArticles.filter(a => a.status === 'published' || a.status === 'edited');
    const aiDrafts = allArticles.filter(a => a.status === 'unreviewed_ai');

    return (
        <main className="min-h-screen bg-gray-50 pb-20">
            <Header />

            <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-naija-dark">Admin Dashboard</h1>
                        <p className="text-gray-500">Manage your news stories and portals.</p>
                    </div>
                    <div className="flex gap-4">
                        <form action={handleScanAction}>
                            <button className="bg-white text-naija-dark border border-gray-200 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all flex items-center gap-2">
                                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                                Run AI Scanner
                            </button>
                        </form>
                        <Link
                            href="/admin/new"
                            className="bg-naija-green text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
                        >
                            + New Story
                        </Link>
                    </div>
                </div>

                {/* AI Review Queue Section */}
                {aiDrafts.length > 0 && (
                    <div className="mb-12">
                        <div className="flex items-center gap-3 mb-6">
                            <h2 className="text-xl font-black text-naija-dark uppercase tracking-tight">AI Review Queue</h2>
                            <span className="bg-blue-100 text-blue-600 text-xs font-bold px-2 py-0.5 rounded-full">
                                {aiDrafts.length} Action Required
                            </span>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                            {aiDrafts.map((draft) => (
                                <div key={draft.id} className="bg-white rounded-2xl p-6 shadow-sm border-l-4 border-blue-500 flex flex-col md:flex-row justify-between items-center gap-6">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-[10px] font-black bg-blue-50 text-blue-600 px-2 py-0.5 rounded uppercase">AI Generated</span>
                                            {draft.factCheckWarning && (
                                                <span className="text-[10px] font-black bg-red-50 text-red-600 px-2 py-0.5 rounded uppercase flex items-center gap-1">
                                                    ⚠️ Fact-Check Needed
                                                </span>
                                            )}
                                            <span className="text-xs text-gray-400 font-medium">Topic: {draft.category}</span>
                                            <span className="text-xs text-blue-500 font-bold ml-auto">{draft.sourceUrls?.length || 0} Sources</span>
                                        </div>
                                        <h3 className="text-lg font-bold text-naija-dark mb-2">{draft.title}</h3>
                                        <p className="text-sm text-gray-500 line-clamp-2 mb-4">{draft.summary || draft.body.substring(0, 150) + "..."}</p>
                                        <div className="text-xs text-gray-400 italic">Sources: {draft.sourceCredits || 'Various Nigerian Outlets'}</div>
                                    </div>
                                    <div className="flex gap-2 w-full md:w-auto">
                                        <Link
                                            href={`/admin/review/${draft.id}`}
                                            className="flex-1 md:flex-none text-center bg-gray-900 text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-gray-800 transition-colors"
                                        >
                                            Review & Edit
                                        </Link>
                                        <form action={handleQuickPostAction} className="contents">
                                            <input type="hidden" name="id" value={draft.id} />
                                            <button type="submit" className="flex-1 md:flex-none bg-naija-green/10 text-naija-green px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-naija-green/20 transition-colors">
                                                Quick Post
                                            </button>
                                        </form>
                                        <form action={handleRejectAction} className="contents">
                                            <input type="hidden" name="id" value={draft.id} />
                                            <button type="submit" className="flex-1 md:flex-none bg-red-50 text-red-500 px-4 py-2.5 rounded-lg font-bold text-sm hover:bg-red-100 transition-colors">
                                                Reject
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <h2 className="text-xl font-black text-naija-dark uppercase tracking-tight mb-6">Published Content</h2>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 text-xs font-black uppercase text-gray-400">Article</th>
                                <th className="px-6 py-4 text-xs font-black uppercase text-gray-400">Category</th>
                                <th className="px-6 py-4 text-xs font-black uppercase text-gray-400">Region</th>
                                <th className="px-6 py-4 text-xs font-black uppercase text-gray-400">Date</th>
                                <th className="px-6 py-4 text-xs font-black uppercase text-gray-400 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {publishedArticles.map((article) => (
                                <tr key={article.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-naija-dark flex items-center gap-2">
                                            {article.title}
                                            {article.isAI && <span className="text-[10px] bg-blue-50 text-blue-500 px-1.5 py-0.5 rounded font-black">AI</span>}
                                        </div>
                                        <div className="text-xs text-gray-400">By {article.author}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs font-bold px-2 py-1 bg-green-50 text-naija-green rounded uppercase">
                                            {article.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600 font-medium">{article.region}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {new Date(article.publish_date).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-between">
                                            <span className="flex items-center gap-1.5 text-xs font-bold text-green-600">
                                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                                {article.status === 'edited' ? 'Edited' : 'Published'}
                                            </span>
                                            <form action={handleRejectAction}>
                                                <input type="hidden" name="id" value={article.id} />
                                                <button
                                                    type="submit"
                                                    className="text-red-400 hover:text-red-600 transition-colors p-1"
                                                    title="Delete Article"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </form>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    );
}
