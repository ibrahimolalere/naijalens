"use client";

export default function Newsletter() {
    return (
        <section className="py-20 pb-32">
            <div className="container mx-auto px-4">
                <div className="bg-naija-green rounded-[2rem] p-8 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-naija-green/20">
                    {/* Ambient Background Elements */}
                    <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 bg-black/20 rounded-full blur-3xl" />

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <div className="inline-block bg-black/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 text-naija-dark">
                            Stay Informed
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none text-naija-dark drop-shadow-sm">
                            The Daily <span className="opacity-60">lens 9</span>
                        </h2>
                        <p className="text-lg md:text-2xl mb-12 text-naija-dark/80 font-medium leading-relaxed max-w-xl mx-auto">
                            Get the most important Nigerian perspective delivered to your inbox every morning.
                        </p>

                        <form
                            className="flex flex-col sm:flex-row gap-4 bg-black/10 backdrop-blur-xl p-2 rounded-[1.5rem] border border-white/20 shadow-inner group focus-within:border-white/40 transition-colors"
                            onSubmit={(e) => {
                                e.preventDefault();
                                alert("Thanks for subscribing! (Demo Only)");
                            }}
                        >
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="flex-1 bg-transparent px-6 py-4 text-white placeholder:text-white/50 focus:outline-none font-bold text-lg"
                                required
                            />
                            <button className="bg-white text-naija-green px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-naija-dark hover:text-white transition-all shadow-2xl shadow-black/10 active:scale-[0.98] text-sm md:text-base">
                                Join the List
                            </button>
                        </form>

                        <p className="mt-8 text-xs font-medium opacity-60">
                            Join 50,000+ readers. No spam. Unsubscribe anytime.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
