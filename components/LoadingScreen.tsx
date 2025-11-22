"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const bootText = [
    "Initializing system...",
    "Loading kernel modules...",
    "Mounting file systems...",
    "Starting network services...",
    "Establishing secure connection...",
    "Access granted.",
];

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
    const [textIndex, setTextIndex] = useState(0);

    useEffect(() => {
        if (textIndex >= bootText.length) {
            setTimeout(onComplete, 500);
            return;
        }

        const timeout = setTimeout(() => {
            setTextIndex((prev) => prev + 1);
        }, 300);

        return () => clearTimeout(timeout);
    }, [textIndex, onComplete]);

    return (
        <motion.div
            className="fixed inset-0 bg-cyber-black z-[100] flex items-center justify-center font-mono text-neon-blue"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="w-80">
                <div className="mb-4 text-xs text-gray-500 border-b border-gray-800 pb-2">
                    BOOT_SEQUENCE_INIT
                </div>
                <div className="space-y-2 text-sm">
                    {bootText.slice(0, textIndex + 1).map((text, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-2"
                        >
                            <span className="text-neon-pink">&gt;</span>
                            {text}
                            {i === textIndex && i < bootText.length - 1 && (
                                <span className="animate-pulse">_</span>
                            )}
                        </motion.div>
                    ))}
                </div>
                <div className="mt-8 h-1 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-neon-blue"
                        initial={{ width: "0%" }}
                        animate={{ width: `${((textIndex + 1) / bootText.length) * 100}%` }}
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default LoadingScreen;
