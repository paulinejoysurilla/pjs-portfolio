import { ArrowDown } from "lucide-react";
import RotatingText from "@/blocks/RotatingText/RotatingText.jsx";


export const HeroSecton = () => {
    return (
        <section id="hero"
            className="relative min-h-screen flex flex-col items-center justify-center px-4"
        >
            <div className="container max-w-4xl mx-auto text-center z-10">
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-8xl font-bold tracking-tight flex flex-wrap justify-center items-center gap-2">
                        <span className="opacity-0 animate-fade-in inline-block"> Hi, I'm</span>
                        <RotatingText
                        texts={['Pauline', 'Surilla']}
                        mainClassName="inline-flex ml-4 px-2 sm:px-2 md:px-3 text-black overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg bg-primary text-white"
                        staggerFrom={"last"}
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "-120%" }}
                        staggerDuration={0.050}
                        splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                        transition={{ type: "spring", damping: 30, stiffness: 400 }}
                        rotationInterval={3000}
                        />
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-4">
                        Crafting cosmic experiences in the vast universe of the web.
                    </p>
                    
                    <div className="pt-4 opacity-0 animate-fade-in-delay-4">
                        <a href="#projects" className="cosmic-button">
                            View My Work
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
