"use client";

import { motion } from "framer-motion";
import TerminalBox from "@/components/ui/TerminalBox";

const skills = [
    { name: "Frontend Development", level: 90 },
    { name: "Backend Security", level: 85 },
    { name: "Network Analysis", level: 75 },
    { name: "Cryptography", level: 70 },
];

const About = () => {
    return (
        <section id="about" className="py-20 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-mono font-bold text-white mb-4">
                        <span className="text-neon-blue">01.</span> About Me
                    </h2>
                    <div className="h-1 w-20 bg-neon-blue" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        <div className="prose prose-invert max-w-none text-gray-400">
                            <p className="mb-4">
                                Hello! I&apos;m a software engineer with a passion for cybersecurity. I enjoy creating things that live on the internet, whether that be websites, applications, or anything in between.
                            </p>
                            <p className="mb-4">
                                My goal is to build performant and secure applications that provide pixel-perfect, performant experiences.
                            </p>
                            <p>
                                Here are a few technologies I&apos;ve been working with recently:
                            </p>
                            <ul className="grid grid-cols-2 gap-2 mt-4 font-mono text-sm text-neon-cyan list-disc list-inside">
                                <li>TypeScript</li>
                                <li>Next.js</li>
                                <li>Node.js</li>
                                <li>Python</li>
                                <li>Rust</li>
                                <li>AWS</li>
                            </ul>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                    >
                        <TerminalBox title="skills.json">
                            <div className="space-y-6">
                                {skills.map((skill, index) => (
                                    <div key={skill.name}>
                                        <div className="flex justify-between mb-1 text-xs font-mono">
                                            <span className="text-gray-300">{skill.name}</span>
                                            <span className="text-neon-blue">{skill.level}%</span>
                                        </div>
                                        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-neon-blue"
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </TerminalBox>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
