import { ArrowUp, Linkedin, Github, Mail } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="px-4 bg-card border-t border-border mt-40">
            <div className="max-w-5xl mx-auto py-12 space-y-8 text-center">

                {/* Connect With Me Section */}
                <div>
                    <h3 className="text-xl font-semibold mb-4">Connect With Me</h3>
                    <div className="flex justify-center space-x-6">
                        <a  href="mailto:surillapauline@gmail.com" target="_blank" rel="noreferrer">
                            <Mail size={28} className="text-primary hover:opacity-80 transition" />
                        </a>
                        <a href="https://www.linkedin.com/in/pauline-surilla/" target="_blank" rel="noreferrer">
                            <Linkedin size={28} className="text-primary hover:opacity-80 transition" />
                        </a>
                        <a href="https://github.com/paulinejoysurilla" target="_blank" rel="noreferrer">
                            <Github size={28} className="text-primary hover:opacity-80 transition" />
                        </a>
                    </div>
                </div>

                {/* Divider */}
                <hr className="border-border" />

                {/* Bottom Footer */}
                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
                    <p className="text-sm text-muted-foreground">
                        &copy; {new Date().getFullYear()} Pauline Surilla. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}