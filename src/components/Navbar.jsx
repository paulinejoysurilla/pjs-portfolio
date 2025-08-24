import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";

const navItems = [
    {name: "Home", href: "#hero"},
    {name: "About", href: "#about"},
    {name: "Skills", href: "#skills"},
    {name: "Projects", href: "#projects"},
];

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { isDarkMode } = useTheme();
    

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll)
    }, []);
    return (
        <nav 
            className={cn(
                "fixed w-full z-40 transition-all duration-300",
                isScrolled ? "py-3" : "py-5"
        )}
        >
            
            <div className="container flex items-center md:justify-center">
                
                {/* Desktop Nav */}
                <div className={cn(
                        "hidden md:flex space-x-8 py-3 px-6 rounded-full transition-all duration-500 ease-in-out justify-between  backdrop-blur-md shadow-xs",
                        isScrolled ? "rounded-[2rem] shadow-md w-[500px] animate-expand-nav"
                        : "rounded-full shadow-none w-[600px]",
                        isDarkMode ? "bg-primary-foreground/40" : "bg-primary/50"
                )}
                >
                    {navItems.map((item, key) => (
                        <a key={key} href={item.href} 
                        className={cn(
                            "text-shadow-[0_1px_2px_rgb(0_0_0_0.4)] hover:-translate-y-0.5 hover:scale-115 hover:text-shadow-none delay-150 ease-in-out transition duration-300",
                            isDarkMode ? "text-white hover:text-background" : "text-white/90 hover:text-white"
                    )}
                    >
                            {item.name}
                        </a>
                    ))}
                </div>

                {/* Mobile Nav */}

                <button onClick={() => setIsMenuOpen((prev) => !prev)}
                    className="md:hidden p-2 text-foreground z-50"
                    aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
                > 
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />} 
                </button>

                <div className={cn(
                    "fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
                    "transition-all duration-300 md:hidden",
                    isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}>
                    <div className="flex flex-col space-y-8 text-xl">
                        {navItems.map((item, key) => (
                            <a key={key} href={item.href} className="text-foreground/80 hover:text-primary transition-colors duration-300"
                            onClick={() => setIsMenuOpen(false)}>
                                {item.name}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
}