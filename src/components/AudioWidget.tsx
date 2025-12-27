"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, Square, Volume2, Settings2 } from "lucide-react";

interface AudioWidgetProps {
    text: string;
    title: string;
}

export default function AudioWidget({ text, title }: AudioWidgetProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [rate, setRate] = useState(1);
    const [showSettings, setShowSettings] = useState(false);
    const synth = useRef<SpeechSynthesis | null>(null);
    const utterance = useRef<SpeechSynthesisUtterance | null>(null);

    useEffect(() => {
        synth.current = window.speechSynthesis;
        return () => {
            if (synth.current) {
                synth.current.cancel();
            }
        };
    }, []);

    const speak = () => {
        if (!synth.current) return;

        if (isPlaying) {
            synth.current.pause();
            setIsPlaying(false);
            return;
        }

        if (synth.current.paused) {
            synth.current.resume();
            setIsPlaying(true);
            return;
        }

        // Clean text - remove extra spaces, markdown if any (though article body is likely plain text here)
        const fullContent = `${title}. ${text}`;
        utterance.current = new SpeechSynthesisUtterance(fullContent);
        utterance.current.rate = rate;
        utterance.current.lang = "en-US"; // Defaulting to US English, but could detect.

        utterance.current.onboundary = (event) => {
            const charIndex = event.charIndex;
            const percentage = (charIndex / fullContent.length) * 100;
            setProgress(percentage);
        };

        utterance.current.onend = () => {
            setIsPlaying(false);
            setProgress(100);
            setTimeout(() => setProgress(0), 1000);
        };

        synth.current.speak(utterance.current);
        setIsPlaying(true);
    };

    const stop = () => {
        if (synth.current) {
            synth.current.cancel();
            setIsPlaying(false);
            setProgress(0);
        }
    };

    return (
        <div className="bg-card rounded-2xl p-4 md:p-6 mb-8 border border-card-border shadow-sm relative overflow-hidden group transition-colors">
            {/* Ambient Background Pattern */}
            <div className="absolute top-0 right-0 opacity-5 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                <Volume2 size={200} />
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
                <div className="flex items-center gap-4">
                    <button
                        onClick={speak}
                        className="w-14 h-14 bg-naija-green text-white rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-naija-green/20"
                    >
                        {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                    </button>
                    <div>
                        <h4 className="text-sm font-black uppercase tracking-widest text-naija-dark">Listen to article</h4>
                        <p className="text-xs text-muted-foreground font-medium">AI-generated voice overview</p>
                    </div>
                </div>

                <div className="flex-1 max-w-md w-full">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase">{isPlaying ? "Now Reading" : "Paused"}</span>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setShowSettings(!showSettings)}
                                className="text-muted-foreground hover:text-naija-green transition-colors"
                            >
                                <Settings2 size={16} />
                            </button>
                            <button
                                onClick={stop}
                                className="text-muted-foreground hover:text-red-500 transition-colors"
                                disabled={!isPlaying && progress === 0}
                            >
                                <Square size={16} fill="currentColor" />
                            </button>
                        </div>
                    </div>
                    {/* Progress Bar */}
                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                        <div
                            className="h-full bg-naija-green transition-all duration-300 ease-linear shadow-[0_0_8px_rgba(45,153,153,0.5)]"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </div>

            {/* Settings Dropdown */}
            {showSettings && (
                <div className="mt-4 pt-4 border-t border-card-border animate-in fade-in slide-in-from-top-1">
                    <div className="flex items-center gap-4">
                        <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider whitespace-nowrap">Reading Speed</label>
                        <div className="flex gap-2">
                            {[0.75, 1, 1.25, 1.5, 2].map((s) => (
                                <button
                                    key={s}
                                    onClick={() => {
                                        setRate(s);
                                        if (isPlaying) {
                                            stop();
                                            // auto restart with new rate? maybe better to just let user press play again
                                        }
                                    }}
                                    className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${rate === s
                                        ? "bg-naija-green text-white"
                                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                                        }`}
                                >
                                    {s}x
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
