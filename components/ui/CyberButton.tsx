"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface CyberButtonProps extends HTMLMotionProps<"button"> {
    children: React.ReactNode;
    variant?: "primary" | "secondary";
}

const CyberButton = ({ children, className, variant = "primary", ...props }: CyberButtonProps) => {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                "relative px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider transition-all duration-300",
                "border border-neon-blue text-neon-blue hover:bg-neon-blue/10 hover:shadow-[0_0_10px_rgba(59,130,246,0.5)]",
                variant === "secondary" && "border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10 hover:shadow-[0_0_10px_rgba(0,217,255,0.5)]",
                className
            )}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            {/* Corner accents */}
            <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-current" />
            <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-current" />
            <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-current" />
            <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-current" />
        </motion.button>
    );
};

export default CyberButton;
