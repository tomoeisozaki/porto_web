"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import { ExternalLink, Github, Folder } from "lucide-react";
import { cn } from "@/lib/utils";

const projects = [
    {
        id: 1,
        title: "SecureVault",
        description: "A zero-knowledge encryption password manager built with Rust and WebAssembly.",
        tech: ["Rust", "WASM", "React", "Actix"],
        category: "Security",
        github: "#",
        link: "#",
    },
    {
        id: 2,
        title: "CyberTrace",
        description: "Network traffic analysis tool visualizing packet flows in real-time.",
        tech: ["Python", "D3.js", "Socket.io", "Flask"],
        category: "Networking",
        github: "#",
        link: "#",
    },
    {
        id: 3,
        title: "GhostChat",
        description: "End-to-end encrypted messaging app with self-destructing messages.",
        tech: ["Next.js", "Signal Protocol", "Firebase"],
        category: "Web",
        github: "#",
        link: "#",
    },
    {
        id: 4,
        title: "PentestGPT",
        description: "AI-powered automated penetration testing report generator.",
        tech: ["OpenAI API", "Python", "LangChain"],
        category: "AI",
        github: "#",
        link: "#",
    },
];

const categories = ["All", "Security", "Web", "Networking", "AI"];

const Projects = () => {
    const { projectFilter, setFilter } = useStore();

    const filteredProjects = projectFilter === "All" || projectFilter === "all"
        ? projects
        : projects.filter(p => p.category === projectFilter);

    return (
        <section id="projects" className="py-20 bg-cyber-dark/30">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-mono font-bold text-white mb-4">
                        <span className="text-neon-blue">02.</span> Projects
                    </h2>
                    <div className="h-1 w-20 bg-neon-blue mb-8" />

                    {/* Filter */}
                    <div className="flex flex-wrap gap-4 mb-8">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={cn(
                                    "px-4 py-2 text-sm font-mono border transition-all duration-300",
                                    projectFilter === cat
                                        ? "border-neon-blue text-neon-blue bg-neon-blue/10"
                                        : "border-gray-700 text-gray-400 hover:border-neon-cyan hover:text-neon-cyan"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </motion.div>

                <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                key={project.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group relative bg-cyber-dark border border-gray-800 p-6 rounded-lg hover:-translate-y-2 transition-transform duration-300 hover:border-neon-blue"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <Folder className="text-neon-blue w-10 h-10" />
                                    <div className="flex gap-4">
                                        <a href={project.github} className="text-gray-400 hover:text-white transition-colors">
                                            <Github size={20} />
                                        </a>
                                        <a href={project.link} className="text-gray-400 hover:text-white transition-colors">
                                            <ExternalLink size={20} />
                                        </a>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-3 mt-auto">
                                    {project.tech.map((t) => (
                                        <span key={t} className="text-xs font-mono text-neon-cyan">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
