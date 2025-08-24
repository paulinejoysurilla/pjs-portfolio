import { ThemeToggle } from "@/components/ThemeToggle";
import { StarBackground } from "@/components/StarBackground";
import { Navbar } from "@/components/Navbar";
import { HeroSecton } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Footer } from "../components/Footer";
import Aurora from "@/blocks/Aurora/Aurora.jsx"
import { GalaxyBackground } from "../components/GalaxyBackground";
import { useTheme } from "@/context/ThemeContext";

export const Home = () => {
    const { isDarkMode } = useTheme();

    return (
        <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
                {/* Theme Toggle */}
                <ThemeToggle />

                {/* Background Effect */}
                 {isDarkMode ? <StarBackground /> : <GalaxyBackground />}


                {/* Navbar */}
                <Navbar />

                {/* ReactBits - Aurora background effect */}
                <div style={{ width: '100%', height: '400px', position: 'absolute' }} className="z-[5] pointer-events-none">
                    <Aurora
                        colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
                        blend={1.0}
                        amplitude={1.0}
                        speed={0.5}
                    />
                </div>

                {/* Main Content */}
                <main>
                    <HeroSecton />
                    <AboutSection />
                    <SkillsSection />
                    <ProjectsSection />
                </main>


                {/* Footer */}
                <Footer />
        </div>
    );
}