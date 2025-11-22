"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";
import { useStore } from "@/store/useStore";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
];

const Navbar = () => {
    const { activeSection, isMenuOpen, toggleMenu, closeMenu } = useStore();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        closeMenu();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
                scrolled ? "bg-cyber-black/80 backdrop-blur-md border-neon-blue/20 py-4" : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <div
                    className="flex items-center gap-2 font-mono text-neon-blue cursor-pointer"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                    <Terminal size={20} />
                    <span className="font-bold text-lg tracking-tighter">~/PORTFOLIO</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => handleNavClick(item.href)}
                            className={cn(
                                "text-sm font-mono uppercase tracking-widest hover:text-neon-blue transition-colors relative group",
                                activeSection === item.name.toLowerCase() ? "text-neon-blue" : "text-gray-400"
                            )}
                        >
                            <span className="relative z-10">
                                <span className="text-neon-pink mr-1 opacity-0 group-hover:opacity-100 transition-opacity">&gt;</span>
                                {item.name}
                            </span>
                            {activeSection === item.name.toLowerCase() && (
                                <motion.span
                                    layoutId="activeTab"
                                    className="absolute -bottom-1 left-0 w-full h-[2px] bg-neon-blue"
                                />
                            )}
                        </button>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-neon-blue"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-cyber-black/95 border-b border-neon-blue/20 overflow-hidden"
                    >
                        <nav className="flex flex-col p-6 gap-4">
                            {navItems.map((item) => (
                                <button
                                    key={item.name}
                                    onClick={() => handleNavClick(item.href)}
                                    className={cn(
                                        "text-left font-mono text-lg uppercase tracking-widest hover:text-neon-blue transition-colors py-2 border-l-2 pl-4",
                                        activeSection === item.name.toLowerCase()
                                            ? "text-neon-blue border-neon-blue bg-neon-blue/5"
                                            : "text-gray-400 border-transparent"
                                    )}
                                >
                                    {item.name}
                                </button>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
