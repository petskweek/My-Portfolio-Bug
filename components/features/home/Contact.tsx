import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, ArrowUpRight, Send } from "lucide-react";
import { Section } from "@/components/common/Section";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Contact() {
    return (
        <Section id="contact" className="py-24 px-4 relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10" />

            <div className="container max-w-4xl mx-auto">
                <div className="relative group rounded-[2.5rem] border bg-card/50 backdrop-blur-xl p-8 md:p-16 overflow-hidden shadow-2xl">
                    
                    {/* Decorative Gradient Line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

                    <div className="flex flex-col items-center text-center space-y-8">
                        {/* Status Badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold uppercase tracking-wider text-emerald-500 animate-pulse">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Available for new projects
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">
                                Let's Build Something <br /> 
                                <span className="text-primary">Extraordinary.</span>
                            </h2>
                            <p className="max-w-[550px] mx-auto text-muted-foreground text-base md:text-lg leading-relaxed">
                                Whether you have a specific project in mind or just want to explore the possibilities of working together, my inbox is always open.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                            <Button size="lg" className="h-14 px-8 rounded-2xl text-base font-bold shadow-xl shadow-primary/20 group/btn w-full sm:w-auto" asChild>
                                <Link href="mailto:hello@example.com">
                                    <Send className="mr-2 h-5 w-5 transition-transform group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1" />
                                    Send an Email
                                </Link>
                            </Button>

                            <Button variant="outline" size="lg" className="h-14 px-8 rounded-2xl text-base font-bold hover:bg-secondary/80 w-full sm:w-auto" asChild>
                                <Link href="https://linkedin.com" target="_blank">
                                    <MessageSquare className="mr-2 h-5 w-5" />
                                    LinkedIn
                                    <ArrowUpRight className="ml-1 h-4 w-4 opacity-50" />
                                </Link>
                            </Button>
                        </div>

                        {/* Subtle Footer Info */}
                        <div className="pt-8 flex items-center gap-6 text-[11px] font-medium text-muted-foreground uppercase tracking-[0.2em]">
                            <span className="hover:text-primary transition-colors cursor-default">Fast Response</span>
                            <span className="h-1 w-1 rounded-full bg-border" />
                            <span className="hover:text-primary transition-colors cursor-default">Global Collaboration</span>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}