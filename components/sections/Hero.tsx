"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import GlitchText from "@/components/ui/GlitchText";
import CyberButton from "@/components/ui/CyberButton";
import TerminalBox from "@/components/ui/TerminalBox";

const Hero = () => {
    const [text, setText] = useState("");
    const fullText = "Full Stack Developer | Cybersecurity Enthusiast";
    const [showCursor, setShowCursor] = useState(true);

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setText(fullText.slice(0, i + 1));
            i++;
            if (i > fullText.length) clearInterval(interval);
        }, 50);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setShowCursor((prev) => !prev);
        }, 530);
        return () => clearInterval(cursorInterval);
    }, []);

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            <div className="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="text-neon-blue font-mono mb-2">Hi, my name is</p>
                        <GlitchText
                            text="TOMOE ISOZAKI"
                            as="h1"
                            className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-4"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className="h-8 font-mono text-neon-cyan text-lg md:text-xl"
                    >
                        &gt; {text}
                        <span className={`${showCursor ? "opacity-100" : "opacity-0"} transition-opacity`}>_</span>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5, duration: 0.5 }}
                        className="text-gray-400 max-w-lg text-lg leading-relaxed"
                    >
                        I build accessible, pixel-perfect, and secure web experiences.
                        Merging creative design with robust security practices.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2, duration: 0.5 }}
                        className="flex gap-4 pt-4"
                    >
                        <CyberButton onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                            View Projects
                        </CyberButton>
                        <CyberButton variant="secondary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                            Contact Me
                        </CyberButton>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="hidden md:block"
                >
                    <TerminalBox title="kiryu@CMIYC:~" className="w-full max-w-md mx-auto shadow-[0_0_50px_rgba(59,130,246,0.1)]">
                        <div className="space-y-2 font-mono text-sm">
                            <div className="flex gap-2">
                                <span className="text-neon-blue">kiryu@CMIYC:~$</span>
                                <span className="text-white">whoami</span>
                            </div>
                            <div className="text-gray-300 pl-4">
                                <p>Name: Tomoe Isozaki</p>
                                <p>Role: Full Stack Developer</p>
                                <p>Location: Bali, Indonesia</p>
                                <p>Status: <span className="text-neon-blue">Online</span></p>
                            </div>
                            <div className="flex gap-2 pt-2">
                                <span className="text-neon-blue">kiryu@CMIYC:~$</span>
                                <span className="animate-pulse">_</span>
                            </div>
                        </div>
                    </TerminalBox>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
