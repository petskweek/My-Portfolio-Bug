import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail, Code2, Sparkles } from "lucide-react";
import { Section } from "@/components/common/Section";

export function Hero() {
    return (
        <Section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
            {/* Soft Background Glow */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_45%_at_50%_50%,rgba(120,119,198,0.1),rgba(255,255,255,0))]" />

            <div className="container max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                
                {/* Left Side: Intro & Bio */}
                <div className="flex flex-col space-y-6 text-center lg:text-right order-2 lg:order-1">
                    <div className="space-y-2">
                        <h2 className="text-sm font-semibold tracking-widest uppercase text-primary flex items-center justify-center lg:justify-end gap-2">
                            <Sparkles className="h-4 w-4" /> Meet the Maker
                        </h2>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                            Digital Craftsman
                        </h1>
                    </div>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                        I am a passionate developer focused on creating seamless user experiences through clean code and thoughtful design.
                    </p>
                    <div className="flex justify-center lg:justify-end gap-3">
                        <Link href="/projects">
                            <Button size="sm" className="rounded-full px-6">
                                My Work <ArrowRight className="ml-2 h-3 w-3" />
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Center: Image & Socials */}
                <div className="flex flex-col items-center space-y-6 order-1 lg:order-2">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-b from-primary/20 to-transparent blur-2xl rounded-full opacity-50" />
                        <Image
                            src="/ye.jpg"
                            alt="Portfolio Profile"
                            width={320}
                            height={400}
                            priority
                            className="relative rounded-2xl shadow-xl object-cover w-64 md:w-80 aspect-[3/4] border-4 border-background transition-transform duration-500 group-hover:scale-[1.01]"
                        />
                    </div>
                    
                    {/* Badge and Social Icons Below Image */}
                    <div className="flex flex-col items-center space-y-4">
                        <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/20">
                            Available for freelance projects
                        </span>
                        
                        <div className="flex items-center gap-5 text-muted-foreground">
                            <Link href="https://github.com" target="_blank" className="hover:text-primary transition-all hover:-translate-y-1">
                                <Github className="h-5 w-5" />
                            </Link>
                            <Link href="https://linkedin.com" target="_blank" className="hover:text-primary transition-all hover:-translate-y-1">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                            <Link href="mailto:your-email@example.com" className="hover:text-primary transition-all hover:-translate-y-1">
                                <Mail className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Right Side: Skills & Details */}
                <div className="flex flex-col space-y-6 text-center lg:text-left order-3">
                    <div className="space-y-2">
                        <h2 className="text-sm font-semibold tracking-widest uppercase text-primary flex items-center justify-center lg:justify-start gap-2">
                            <Code2 className="h-4 w-4" /> My Craft
                        </h2>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                            Full Stack Logic
                        </h1>
                    </div>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                        Specializing in modern technologies to bring ambitious ideas to life, from conceptual wireframes to full-scale deployment.
                    </p>
                    <ul className="text-xs md:text-sm space-y-2 font-medium text-foreground/80">
                        <li className="flex items-center justify-center lg:justify-start gap-2">
                            <span className="h-1 w-1 rounded-full bg-primary" /> User-Centric Design
                        </li>
                        <li className="flex items-center justify-center lg:justify-start gap-2">
                            <span className="h-1 w-1 rounded-full bg-primary" /> Scalable Architecture
                        </li>
                    </ul>
                </div>

            </div>
        </Section>
    );
}