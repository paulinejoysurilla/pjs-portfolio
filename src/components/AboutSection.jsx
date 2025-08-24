import { Briefcase, Code, User } from "lucide-react";
import ProfileCard from "@/blocks/ProfileCard/ProfileCard.jsx"

export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            {" "}
            <div className="container mx-autoo max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center wave-title">
                    About <span className="text-primary"> Me</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* About Me - Left */}
                    <div className="space-y-6 text-md leading-7">
                        <p className="text-muted-foreground">
                            Hey there! I'm a web developer on a journey through the vast universe of web development. I love exploring, learning, and building digital experiences that make an impact.
                        </p>

                        <p className="text-muted-foreground">
                            In my exploration, I’ve mostly navigated PHP, Laravel, JavaScript, Vue, and WordPress. But whenever I get the chance, I love venturing into new spaces and dimensions that deepen my understanding of the web development universe.
                        </p>
                    </div>

                    {/* About Me - Right */}
                    <div className="grid grid-cols-1 gap-6">
                        <ProfileCard
                            name="Pauline Surilla"
                            title="Web Developer"
                            iconUrl="/projects/profileoverlay.jpg"
                            avatarUrl="/projects/profile.png"
                            showUserInfo={false}
                            enableTilt={true}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}