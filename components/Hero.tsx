"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Github, Twitter, MessageCircle, Linkedin, Instagram, Code2 } from 'lucide-react';

export default function Hero() {
    const roles = [
        "Solutions Architect",
        "Frontend Developer",
        "Backend Developer",
        "Full Stack Developer",
        "Mobile Developer"
    ];

    const [displayText, setDisplayText] = useState("");
    const [roleIndex, setRoleIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [speed, setSpeed] = useState(150);

    useEffect(() => {
        const handleTyping = () => {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                setDisplayText(currentRole.substring(0, displayText.length - 1));
                setSpeed(50);
            } else {
                setDisplayText(currentRole.substring(0, displayText.length + 1));
                setSpeed(150);
            }

            if (!isDeleting && displayText === currentRole) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && displayText === "") {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % roles.length);
            }
        };

        const timer = setTimeout(handleTyping, speed);
        return () => clearTimeout(timer);
    }, [displayText, isDeleting, roleIndex, roles, speed]);

    const socialIcons = [
        { name: "Github", icon: <Github size={24} />, href: "#" },
        { name: "Twitter", icon: <Twitter size={24} />, href: "#" },
        { name: "WhatsApp", icon: <MessageCircle size={24} />, href: "#" },
        { name: "Linkedin", icon: <Linkedin size={24} />, href: "#" },
        { name: "Instagram", icon: <Instagram size={24} />, href: "#" },
    ];

    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 pt-24 overflow-hidden">
            <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-16 md:gap-32">

                {/* Left Aspect: Square Icon with Animations */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative shrink-0"
                >
                    <div className="w-64 h-64 md:w-80 md:h-80 border-4 border-accent relative bg-background overflow-hidden shadow-[0_0_30px_rgba(45,212,191,0.1)] transition-all duration-500 hover:shadow-[0_0_50px_rgba(45,212,191,0.2)] rounded-none">
                        <Image
                            src="/profile-DtaKRHDw.jpeg"
                            alt="Kazuto"
                            fill
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            priority
                        />
                        {/* The Code icon in the bottom right corner with Float animation */}
                        <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 bg-background p-2 sm:p-4 animate-float rounded-none z-10">
                            <Code2 className="w-20 h-20 md:w-28 md:h-28 text-accent drop-shadow-[0_0_15px_rgba(45,212,191,0.5)]" />
                        </div>
                    </div>
                    {/* Decorative Corner Accents */}
                    <div className="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-accent opacity-50" />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-accent opacity-50" />
                </motion.div>

                {/* Right Aspect: Text Content with Staggered Entrance */}
                <div className="flex flex-col items-start space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-2"
                    >
                        <div className="flex items-center gap-3">
                            <span className="w-10 h-[1px] bg-accent/30" />
                            <span className="text-[10px] font-black text-accent/60 uppercase tracking-[0.4em] italic">System_id // Kazuto_v4.2</span>
                        </div>
                        <h1 className="text-7xl md:text-9xl font-black text-white leading-[0.85] tracking-tighter italic uppercase">
                            Hi, I&apos;m <br />
                            <motion.span
                                whileHover={{
                                    textShadow: [
                                        "2px 0 #ff00c1, -2px 0 #00fff9",
                                        "-2px 0 #ff00c1, 2px 0 #00fff9",
                                        "0 0 #ff00c1, 0 0 #00fff9"
                                    ],
                                }}
                                transition={{ repeat: Infinity, duration: 0.1 }}
                                className="text-accent cursor-pointer relative group inline-block"
                            >
                                KAZUTO
                                <span className="absolute inset-0 bg-accent/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left -z-10" />
                            </motion.span>
                            <span className="text-accent">.</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="h-16 md:h-20"
                    >
                        <h2 className="text-4xl md:text-6xl font-black text-text-dim flex items-center gap-4 italic uppercase tracking-tighter">
                            <span className="text-white">&gt; </span>
                            {displayText}
                            <span className="w-2 h-10 bg-accent animate-pulse" />
                        </h2>
                    </motion.div>

                    {/* Social Icons Row with Staggered Entrance */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="flex items-center gap-8 pt-4 text-white/60"
                    >
                        {socialIcons.map((social, index) => (
                            <motion.a
                                key={social.name}
                                href={social.href}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                                className="hover:text-accent transition-all duration-300 transform hover:scale-125 hover:-translate-y-1 cursor-pointer active:scale-95"
                                title={social.name}
                                aria-label={social.name}
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Background Decorative Element - Subtly pulsing glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl bg-accent/5 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse duration-[10s]" />
        </section>
    );
}
