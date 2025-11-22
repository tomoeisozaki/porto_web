"use client";

import { motion } from "framer-motion";
import { Code, Server, Shield, Terminal, Database, Globe } from "lucide-react";

const skillCategories = [
    {
        title: "Languages",
        icon: <Code className="w-6 h-6" />,
        skills: ["TypeScript", "JavaScript", "Python", "Rust", "Go", "SQL"],
    },
    {
        title: "Frontend",
        icon: <Globe className="w-6 h-6" />,
        skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Vue.js"],
    },
    {
        title: "Backend",
        icon: <Server className="w-6 h-6" />,
        skills: ["Node.js", "Express", "NestJS", "Django", "FastAPI"],
    },
    {
        title: "Security",
        icon: <Shield className="w-6 h-6" />,
        skills: ["OWASP Top 10", "Penetration Testing", "Cryptography", "OAuth 2.0"],
    },
    {
        title: "DevOps",
        icon: <Terminal className="w-6 h-6" />,
        skills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Linux"],
    },
    {
        title: "Database",
        icon: <Database className="w-6 h-6" />,
        skills: ["PostgreSQL", "MongoDB", "Redis", "Supabase"],
    },
];

const Skills = () => {
    return (
        <section id="skills" className="py-20">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-mono font-bold text-white mb-4">
                        <span className="text-neon-blue">03.</span> Skills & Tools
                    </h2>
                    <div className="h-1 w-20 bg-neon-blue" />
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-cyber-dark/50 border border-gray-800 p-6 rounded-lg hover:border-neon-blue transition-colors group"
                        >
                            <div className="flex items-center gap-3 mb-4 text-neon-cyan group-hover:text-neon-blue transition-colors">
                                {category.icon}
                                <h3 className="text-xl font-mono font-bold text-white">{category.title}</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1 text-xs font-mono border border-gray-700 rounded-full text-gray-300 hover:border-neon-cyan hover:text-neon-cyan transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
