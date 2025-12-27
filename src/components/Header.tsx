"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const TOPICS = ["#NairaRate", "#Elections2024", "#Nollywood", "#AFCON", "#TechLagos", "#BuhariLegacy"];
const STATES = ["Lagos", "Abuja", "Port Harcourt", "Kano", "Enugu", "Delta", "Kaduna"];

export default function Header() {
    const [selectedState, setSelectedState] = useState("All States");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-background border-b border-card-border shadow-sm transition-colors duration-300">
            {/* Top Topics Bar */}
            <div className="bg-muted/50 border-b border-card-border py-2">
                <div className="container mx-auto px-4 flex items-center overflow-x-auto no-scrollbar whitespace-nowrap gap-4">
                    <span className="text-xs font-bold uppercase text-gray-400">Trending:</span>
                    {TOPICS.map((topic) => (
                        <Link
                            key={topic}
                            href={`/search?q=${topic.replace("#", "")}`}
                            className="text-xs font-medium text-naija-green hover:underline"
                        >
                            {topic}
                        </Link>
                    ))}
                </div>
            </div>

            {/* Main Nav */}
            <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-8">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative w-12 h-12 flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-full h-full fill-none">
                            <circle cx="50" cy="50" r="45" className="stroke-naija-green stroke-[2] opacity-20" />
                            <g className="stroke-naija-green stroke-[4]" strokeLinecap="round">
                                <path d="M50 5 L50 25" />
                                <path d="M95 50 L75 50" />
                                <path d="M50 95 L50 75" />
                                <path d="M5 50 L25 50" />
                                <path d="M18 18 L32 32" />
                                <path d="M82 18 L68 32" />
                                <path d="M82 82 L68 68" />
                                <path d="M18 82 L32 68" />
                            </g>
                            <circle cx="50" cy="50" r="28" className="fill-naija-green/10 stroke-naija-green stroke-[6]" />
                            <text x="50" y="62" textAnchor="middle" className="fill-foreground font-black text-3xl" style={{ fontFamily: 'var(--font-inter)' }}>9</text>
                        </svg>
                    </div>
                    <span className="text-2xl md:text-3xl font-black tracking-tighter text-foreground uppercase">
                        lens <span className="text-naija-green">9</span>
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-8 font-bold text-[13px] uppercase tracking-widest">
                    {["Politics", "Economy", "Entertainment", "Sports"].map((item) => (
                        <Link
                            key={item}
                            href={`/category/${item.toLowerCase()}`}
                            className="text-muted-foreground hover:text-naija-green transition-colors relative group"
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-naija-green transition-all group-hover:w-full"></span>
                        </Link>
                    ))}

                    <div className="relative group">
                        <button className="flex items-center gap-1 hover:text-naija-green transition-colors">
                            States
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                        </button>
                        <div className="absolute top-full right-0 mt-2 w-48 bg-card border border-card-border shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto py-2 rounded-lg">
                            {STATES.map((state) => (
                                <Link
                                    key={state}
                                    href={`/states/${state.toLowerCase()}`}
                                    className="block px-4 py-2 hover:bg-muted text-sm text-foreground transition-colors"
                                >
                                    {state}
                                </Link>
                            ))}
                        </div>
                    </div>
                </nav>

                <div className="flex items-center gap-2 text-sm font-medium">
                    <button className="p-2 rounded-full hover:bg-muted transition-all text-muted-foreground hover:text-foreground">
                        <Search size={22} />
                    </button>
                    <ThemeToggle />
                    <button
                        className="bg-naija-green text-white px-5 py-2 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-md shadow-naija-green/20 hidden sm:block"
                    >
                        Subscribe
                    </button>
                    <button
                        className="md:hidden p-2 text-muted-foreground"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden fixed inset-0 top-[116px] bg-background z-40 border-t border-card-border overflow-y-auto animate-in slide-in-from-right duration-300">
                    <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
                        <nav className="flex flex-col gap-6 font-bold text-lg uppercase tracking-widest">
                            {["Politics", "Economy", "Entertainment", "Sports"].map((item) => (
                                <Link
                                    key={item}
                                    href={`/category/${item.toLowerCase()}`}
                                    className="text-muted-foreground hover:text-naija-green transition-colors"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item}
                                </Link>
                            ))}
                        </nav>

                        <div className="h-px bg-card-border"></div>

                        <div>
                            <span className="text-xs font-black uppercase text-gray-400 block mb-4">Select State</span>
                            <div className="grid grid-cols-2 gap-2">
                                {STATES.map((state) => (
                                    <Link
                                        key={state}
                                        href={`/states/${state.toLowerCase()}`}
                                        className="px-4 py-2 bg-muted rounded-lg text-sm font-bold text-center"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {state}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="mt-auto pt-8">
                            <button className="w-full bg-naija-green text-white py-4 rounded-xl font-bold uppercase tracking-widest shadow-lg shadow-naija-green/20">
                                Subscribe Now
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
