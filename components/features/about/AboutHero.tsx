import { Section } from "@/components/common/Section";
import { Button } from "@/components/ui/button";
import { Download, Mail, Sparkles, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function AboutHero() {
    return (
        <Section className="relative py-20 lg:py-32 overflow-hidden">
            {/* Background Mesh Gradient */}
            <div className="absolute top-0 left-0 -z-10 h-full w-full opacity-30 [background:radial-gradient(circle_at_20%_20%,rgba(var(--primary),0.15)_0,transparent_40%),radial-gradient(circle_at_80%_80%,rgba(139,92,246,0.15)_0,transparent_40%)]" />

            <div className="container grid lg:grid-cols-2 gap-16 items-center">
                {/* Text Content */}
                <div className="flex flex-col items-center lg:items-start space-y-10 animate-in fade-in slide-in-from-left-10 duration-1000">
                    <div className="space-y-6 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary ring-1 ring-inset ring-primary/20">
                            <User className="h-4 w-4" />
                            About the Developer
                        </div>
                        
                        <div className="space-y-4">
                            <h1 className="text-5xl font-extrabold tracking-tighter sm:text-6xl md:text-7xl">
                                Crafting Digital <br />
                                <span className="text-primary">Excellence</span>
                            </h1>
                            <p className="max-w-[600px] text-muted-foreground text-lg sm:text-xl leading-relaxed">
                                I&apos;m a passionate developer driven by the challenge of creating efficient, scalable, and user-friendly web applications. My approach combines technical logic with creative design to solve real-world problems.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-5 w-full lg:w-auto">
                        <Button size="lg" className="group h-14 px-8 text-base rounded-2xl shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all" asChild>
                            <Link href="/resume.pdf" download>
                                <Download className="mr-2 h-5 w-5 transition-transform group-hover:-translate-y-1" />
                                Download Resume
                            </Link>
                        </Button>
                        <Button variant="outline" size="lg" className="h-14 px-8 text-base rounded-2xl border-2 hover:bg-secondary/50 transition-all" asChild>
                            <Link href="mailto:hello@example.com">
                                <Mail className="mr-2 h-5 w-5" />
                                Get In Touch
                            </Link>
                        </Button>
                    </div>

                    {/* Fun Stat Row */}
                    <div className="flex items-center gap-8 pt-4 border-t w-full justify-center lg:justify-start border-foreground/5">
                        <div>
                            <p className="text-2xl font-bold">50+</p>
                            <p className="text-xs text-muted-foreground uppercase tracking-widest">Projects</p>
                        </div>
                        <div className="h-8 w-[1px] bg-foreground/10" />
                        <div>
                            <p className="text-2xl font-bold">100%</p>
                            <p className="text-xs text-muted-foreground uppercase tracking-widest">Commitment</p>
                        </div>
                    </div>
                </div>

                {/* Image Container */}
                <div className="relative flex justify-center items-center animate-in fade-in zoom-in duration-1000 delay-200">
                    {/* Decorative Ring */}
                    <div className="absolute -inset-4 border border-primary/20 rounded-[2.5rem] animate-pulse-slow" />
                    
                    <div className="relative group">
                        {/* Main Image with a 'tilt' effect */}
                        <div className="relative z-10 overflow-hidden rounded-[2rem] border-4 border-background shadow-2xl transition-all duration-700 group-hover:scale-[1.03]">
                            <Image
                                src="/ye.jpg"
                                alt="DORVYN Profile"
                                width={300}
                                height={400}
                                priority
                                className="object-cover w-full max-w-[300px] aspect-[3/5]"
                            />
                        </div>

                        {/* Floating Interaction Badge */}
                        <div className="absolute -bottom-4 -left-4 z-20 bg-background/80 backdrop-blur-xl p-4 rounded-2xl border shadow-2xl flex items-center gap-3 animate-bounce-slow">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <Sparkles className="h-5 w-5 text-primary" />
                            </div>
                            <div className="pr-2">
                                <p className="text-xs font-bold leading-none">Creative Focus</p>
                                <p className="text-[10px] text-muted-foreground mt-1 text-nowrap">UI/UX & Logic</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}