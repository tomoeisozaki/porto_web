"use client";

import { motion } from "framer-motion";
import CyberButton from "@/components/ui/CyberButton";
import TerminalBox from "@/components/ui/TerminalBox";

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-cyber-dark/30">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl font-mono font-bold text-white mb-4">
                        <span className="text-neon-blue">04.</span> Initialize Connection
                    </h2>
                    <div className="h-1 w-20 bg-neon-blue mx-auto mb-6" />
                    <p className="text-gray-400 max-w-xl mx-auto">
                        My inbox is always open. Whether you have a question, a project idea, or just want to say hi, I&apos;ll try my best to get back to you!
                    </p>
                </motion.div>

                <div className="max-w-2xl mx-auto">
                    <TerminalBox title="contact_form.sh">
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-xs font-mono text-neon-cyan mb-2">
                                        var name: string
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full bg-cyber-black border border-gray-800 rounded p-3 text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-xs font-mono text-neon-cyan mb-2">
                                        var email: string
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full bg-cyber-black border border-gray-800 rounded p-3 text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-xs font-mono text-neon-cyan mb-2">
                                    var message: string
                                </label>
                                <textarea
                                    id="message"
                                    rows={6}
                                    className="w-full bg-cyber-black border border-gray-800 rounded p-3 text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all resize-none"
                                    placeholder="Hello, I'd like to talk about..."
                                />
                            </div>
                            <div className="flex justify-end">
                                <CyberButton type="submit">
                                    Send Message
                                </CyberButton>
                            </div>
                        </form>
                    </TerminalBox>
                </div>
            </div>
        </section>
    );
};

export default Contact;
