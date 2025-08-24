import { useState, useEffect } from "react";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import CardSwap, { Card } from "@/blocks/CardSwap/CardSwap.jsx";
import { useTheme } from "@/context/ThemeContext";
import { useIsMobile } from "@/lib/mobile";

const projects = [
    {
        id: 1,
        title: "CCSLTD",
        description: "CCSLTD is a WordPress website built for a recruitment agency based in Ireland. Developed using Elementor and custom JavaScript, the site delivers a responsive, user-friendly experience to showcase staffing services and construction solutions.",
        image: "/projects/ccsltd.png",
        tags: ["Wordpress", "JavaScript", "Elementor"],
        demoUrl: "https://ccsltd.eu/",
        githubUrl: "#"
    },
    {
        id: 2,
        title: "Boba-bola",
        description: "Boba-bola is a WordPress website developed for a milk tea shop based in Ireland. Built with Elementor, the site highlights the brand's offerings and creates an inviting, modern user experience.",
        image: "/projects/bobabola.png",
        tags: ["Wordpress", "JavaScript", "Elementor"],
        demoUrl: "https://bobabolahangout.com/",
        githubUrl: "#"
    },
    {
        id: 3,
        title: "Lemongrass & Chili",
        description: "A custom POS system for Lemongrass & Chili restaurant, featuring a web app, mobile app, and admin panel. Built with Laravel, Vue.js, Quasar, and MySQL, the system streamlines order processing, inventory management, and overall restaurant operations.",
        image: "/projects/lemongrasschili.png",
        tags: ["Laravel", "Vue.js", "Quasar"],
        demoUrl: "#",
        githubUrl: "#"
    },

];

export const ProjectsSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [fade, setFade] = useState(true);
    const { isDarkMode } = useTheme();
    const isMobile = useIsMobile();

    // When activeIndex changes, trigger fade out/in animation
    useEffect(() => {
        if (!isMobile) return; // Only run on mobile

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % projects.length);
        }, 6000); // Same delay as desktop

        return () => clearInterval(interval); // Clean up
    }, [isMobile]);
    
    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    {" "}
                    Featured <span className="text-primary"> Projects</span>
                </h2>
                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Here are some of my recent projects.
                </p>

                <div className={cn(
                    "grid grid-cols-1 md:grid-cols-2 md:gap-1 items-start border backdrop-blur-md rounded-xl shadow-lg min-h-[500px]",
                    isDarkMode ? "border-white/20 bg-white/10" : "bg-[hsla(250,69%,90%,0.15)]",
                )}>
                    {/* Project Details */}
                    <div
                    className={cn(
                        "flex flex-col h-full transition-opacity duration-300 text-left p-8",
                        fade ? "opacity-100" : "opacity-0"
                    )}
                    >
                    <div className="space-y-6">
                        {/* URL Buttons below title */}
                        <div className="flex gap-4 mt-2">
                        {projects[activeIndex]?.demoUrl && projects[activeIndex].demoUrl !== "#" && (
                            <a
                                href={projects[activeIndex].demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    inline-block px-4 py-2 rounded-md text-primary
                                    border border-primary/30
                                    transition-transform duration-300
                                    hover:bg-primary hover:text-white hover:scale-105
                                    focus:outline-none focus:ring-2 focus:ring-primary
                                "
                                >
                                <ExternalLink />
                                </a>

                        )}
                        {projects[activeIndex]?.githubUrl &&
                            projects[activeIndex].githubUrl !== "#" && (
                            <a
                                href={projects[activeIndex].githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-800 transition"
                            >
                                <Github />
                            </a>
                            )}
                        </div>

                        <h3 className="text-4xl font-semibold">{projects[activeIndex]?.title}</h3>

                        <p className="text-muted-foreground text-md leading-7">{projects[activeIndex]?.description}</p>
                    </div>

                    {/* Tags stick to bottom */}
                    <div className="flex flex-wrap gap-2 mt-auto">
                        {projects[activeIndex]?.tags.map((tag, idx) => (
                        <span
                            key={idx}
                            className="bg-primary/10 text-primary px-2 py-1 rounded text-sm"
                        >
                            {tag}
                        </span>
                        ))}
                    </div>
                    </div>




                    {/* Project Preview */}
                    <div className={cn( 
                        isMobile ? "h-[500px] p-4" : "translate-y-100 translate-x-3 p-4",
                    )}>
                        
                        {isMobile ? (
                          <div className="w-full h-full overflow-hidden rounded-xl">
                            <img
                              src={projects[activeIndex].image}
                              alt={projects[activeIndex].title}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                        ) : (
                          <CardSwap
                            cardDistance={50}
                            verticalDistance={80}
                            delay={6000}
                            pauseOnHover={false}
                            onCardChange={(index) => setActiveIndex(index)}
                          >
                            {projects.map((project) => (
                              <Card key={project.id}>
                                <div className="w-full h-full overflow-hidden rounded-xl">
                                  <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover object-top"
                                  />
                                </div>
                              </Card>
                            ))}
                          </CardSwap>
                        )}

                    </div>
                </div>

            </div>
        </section>
    );
}