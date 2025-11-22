"use client";

import { cn } from "@/lib/utils";

interface GlitchTextProps {
    text: string;
    className?: string;
    as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
}

const GlitchText = ({ text, className, as: Component = "span" }: GlitchTextProps) => {
    return (
        <Component className={cn("relative inline-block group", className)}>
            <span className="relative z-10">{text}</span>
            <span
                className="absolute top-0 left-0 -z-10 w-full h-full text-neon-blue opacity-0 group-hover:opacity-100 group-hover:animate-glitch"
                aria-hidden="true"
            >
                {text}
            </span>
            <span
                className="absolute top-0 left-0 -z-10 w-full h-full text-neon-pink opacity-0 group-hover:opacity-100 group-hover:animate-glitch"
                style={{ animationDelay: "0.1s" }}
                aria-hidden="true"
            >
                {text}
            </span>
        </Component>
    );
};

export default GlitchText;
