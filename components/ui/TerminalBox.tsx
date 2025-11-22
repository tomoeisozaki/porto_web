import { cn } from "@/lib/utils";

interface TerminalBoxProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
}

const TerminalBox = ({ children, className, title = "bash" }: TerminalBoxProps) => {
    return (
        <div className={cn("border border-gray-800 bg-cyber-dark/90 rounded-md overflow-hidden backdrop-blur-sm", className)}>
            <div className="flex items-center justify-between px-4 py-2 bg-gray-900/50 border-b border-gray-800">
                <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                </div>
                <div className="text-xs text-gray-500 font-mono">{title}</div>
            </div>
            <div className="p-4 font-mono text-sm">
                {children}
            </div>
        </div>
    );
};

export default TerminalBox;
