"use client";

import React, { useEffect, useState } from 'react';
import Navbar from "@/components/Navbar";
import { Github, Star, GitFork, ExternalLink, Code } from 'lucide-react';

interface Repo {
    id: number;
    name: string;
    description: string;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string;
    updated_at: string;
}

export default function ProjectsPage() {
    const [repos, setRepos] = useState<Repo[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRepos = async () => {
            try {
                const response = await fetch('https://api.github.com/users/kazutech1/repos?sort=updated&per_page=100');
                if (response.ok) {
                    const data = await response.json();
                    setRepos(data);
                }
            } catch (error) {
                console.error("Error fetching repos:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchRepos();
    }, []);

    return (
        <main className="min-h-screen bg-background text-white selection:bg-accent selection:text-black">
            <Navbar />

            {/* Header Section */}
            <section className="pt-40 pb-20 px-6 relative overflow-hidden border-b border-white/5">
                <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

                <div className="max-w-7xl mx-auto space-y-8 relative z-10 text-center md:text-left">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 justify-center md:justify-start">
                                <div className="h-[2px] w-12 bg-accent" />
                                <span className="text-accent font-black tracking-[0.4em] text-xs uppercase italic underline decoration-accent/20 underline-offset-4">Directory // Active_Repos</span>
                            </div>
                            <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter leading-none uppercase">
                                PROJECT <br /> <span className="text-accent">DASHBOARD.</span>
                            </h1>
                        </div>
                        <div className="bg-white/5 border border-white/5 p-8 text-right hidden lg:block">
                            <p className="text-accent font-black text-sm italic tracking-widest uppercase">Target Hub</p>
                            <p className="text-4xl font-black italic text-white">KAZUTECH1</p>
                        </div>
                    </div>
                    <p className="text-2xl text-text-dim max-w-2xl italic font-medium mx-auto md:mx-0">
                        Accessing the technical vault. Real-time repository synchronization for full-stack, mobile, and infrastructure operations.
                    </p>
                </div>
            </section>

            {/* Grid Section */}
            <section className="py-32 px-6 bg-[#080a0e] min-h-[60vh]">
                <div className="max-w-7xl mx-auto">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="h-64 bg-white/5 animate-pulse border border-white/5" />
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {repos.map((repo) => (
                                <a
                                    key={repo.id}
                                    href={repo.html_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group p-8 bg-white/[0.02] border border-white/5 rounded-none hover:bg-white/[0.05] hover:border-accent/30 transition-all duration-500 flex flex-col justify-between relative overflow-hidden"
                                >
                                    {/* HUD Background Decoration */}
                                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 group-hover:text-accent transition-all duration-500">
                                        <Github size={40} />
                                    </div>

                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-accent text-[10px] font-black tracking-widest uppercase italic">
                                                <div className="w-2 h-2 bg-accent shadow-[0_0_5px_rgba(45,212,191,0.5)]" />
                                                Repo_ID: {repo.id.toString().substring(0, 6)}
                                            </div>
                                            <h3 className="text-2xl font-black text-white italic group-hover:text-accent transition-colors truncate">
                                                {repo.name.toUpperCase()}
                                            </h3>
                                        </div>
                                        <p className="text-sm text-text-dim line-clamp-2 h-10 font-medium italic">
                                            {repo.description || "No description available in the technical logs."}
                                        </p>
                                    </div>

                                    <div className="pt-8 space-y-6">
                                        <div className="flex items-center gap-6">
                                            {repo.language && (
                                                <div className="flex items-center gap-2">
                                                    <Code size={14} className="text-accent" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-white/50">{repo.language}</span>
                                                </div>
                                            )}
                                            <div className="flex items-center gap-2">
                                                <Star size={14} className="text-accent" />
                                                <span className="text-[10px] font-black uppercase tracking-widest text-white/50">{repo.stargazers_count}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <GitFork size={14} className="text-accent" />
                                                <span className="text-[10px] font-black uppercase tracking-widest text-white/50">{repo.forks_count}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30 truncate max-w-[150px]">
                                                Updated: {new Date(repo.updated_at).toLocaleDateString()}
                                            </span>
                                            <ExternalLink size={16} className="text-accent opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500" />
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <footer className="py-16 border-t border-white/5 text-center text-text-dim text-[11px] uppercase tracking-[0.8em] font-black opacity-30 italic">
                © {new Date().getFullYear()} Umeh Chibuike Emmanuel // System_Architect // S-Rank
            </footer>
        </main>
    );
}
