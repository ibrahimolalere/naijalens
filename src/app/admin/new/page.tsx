import { createArticle } from "./actions";
import Header from "@/components/Header";

export default function NewArticlePage() {
    return (
        <main className="min-h-screen bg-gray-50">
            <Header />

            <div className="container mx-auto px-4 py-12 max-w-3xl">
                <div className="mb-10">
                    <h1 className="text-3xl font-black text-naija-dark">Create New Story</h1>
                    <p className="text-gray-500">Fill in the details below to publish a new article.</p>
                </div>

                <form action={createArticle} className="space-y-6">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
                        <div>
                            <label className="block text-sm font-black uppercase text-gray-400 mb-2">Headline</label>
                            <input
                                name="title"
                                required
                                placeholder="Enter a compelling headline"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-naija-green focus:ring-2 focus:ring-naija-green/20 outline-none transition-all font-bold text-lg"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-black uppercase text-gray-400 mb-2">Category</label>
                                <select
                                    name="category"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-naija-green outline-none font-medium"
                                >
                                    <option>Politics</option>
                                    <option>Economy</option>
                                    <option>Entertainment</option>
                                    <option>Sports</option>
                                    <option>Technology</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-black uppercase text-gray-400 mb-2">Region/State</label>
                                <input
                                    name="region"
                                    required
                                    placeholder="e.g. Lagos"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-naija-green outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-black uppercase text-gray-400 mb-2">Author Name</label>
                            <input
                                name="author"
                                required
                                placeholder="Your Name"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-naija-green outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-black uppercase text-gray-400 mb-2">Featured Image URL</label>
                            <input
                                name="image_url"
                                placeholder="https://unsplash.com/..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-naija-green outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-black uppercase text-gray-400 mb-2">Story Content</label>
                            <textarea
                                name="body"
                                required
                                rows={10}
                                placeholder="Write your story here..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-naija-green outline-none font-serif text-lg leading-relaxed"
                            ></textarea>
                            <p className="mt-2 text-xs text-gray-400 italic">Tip: Use bolding and links for better engagement (coming soon for RTF).</p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <button
                            type="submit"
                            className="flex-1 bg-naija-green text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-opacity-90 transition-all shadow-lg shadow-green-200"
                        >
                            Publish Story
                        </button>
                        <button
                            type="button"
                            className="px-8 py-4 rounded-xl border border-gray-200 font-bold text-gray-500 hover:bg-gray-100 transition-all"
                        >
                            Save Draft
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}
