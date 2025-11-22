import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-cyber-dark border-t border-gray-800 py-12 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <h3 className="text-neon-blue font-mono text-xl font-bold mb-2">
                            &lt;CyberPortfolio /&gt;
                        </h3>
                        <p className="text-gray-400 text-sm max-w-xs">
                            Building secure and scalable digital experiences with a hacker mindset.
                        </p>
                    </div>

                    <div className="flex gap-6">
                        <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors transform hover:scale-110">
                            <Github size={24} />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors transform hover:scale-110">
                            <Linkedin size={24} />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-neon-pink transition-colors transform hover:scale-110">
                            <Twitter size={24} />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110">
                            <Mail size={24} />
                        </a>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-600 font-mono">
                    <p>© {new Date().getFullYear()} CyberPortfolio. All systems operational.</p>
                    <pre className="mt-4 text-[10px] leading-none opacity-20 hidden md:block select-none">
                        {`
   _____      _                 
  / ____|    | |                
 | |    _   _| |__   ___ _ __   
 | |   | | | | '_ \\ / _ \\ '__|  
 | |___| |_| | |_) |  __/ |     
  \\_____\\__, |_.__/ \\___|_|     
         __/ |                  
        |___/                   
`}
                    </pre>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
