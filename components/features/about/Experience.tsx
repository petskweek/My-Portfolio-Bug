"use client";

import { useState } from "react";
import { Section } from "@/components/common/Section";
import { Briefcase, ChevronDown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function Experience() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const experiences = [
        {
            title: "Senior Full Stack Developer",
            company: "Tech Solutions Inc.",
            period: "2023 - Present",
            description: "Leading the development of a complex SaaS platform, mentoring junior developers, and implementing CI/CD pipelines.",
        },
        {
            title: "Frontend Developer",
            company: "Creative Agency",
            period: "2021 - 2023",
            description: "Built responsive and interactive websites for various clients, focusing on performance and accessibility.",
        },
        {
            title: "Junior Web Developer",
            company: "StartUp Co.",
            period: "2020 - 2021",
            description: "Assisted in the development of the main product, fixed bugs, and collaborated with the design team.",
        },
    ];

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <Section id="experience" className="min-h-[60vh] flex flex-col items-center justify-center py-20 px-4">
            {/* Centered Wrapper */}
            <div className="w-full max-w-2xl mx-auto space-y-10">
                
                {/* Header - Centered Text */}
                <div className="flex flex-col items-center text-center space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-[10px] font-bold uppercase text-primary border border-primary/20">
                        <Briefcase className="h-3.5 w-3.5" /> Career Journey
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Work Experience</h2>
                    <p className="text-muted-foreground text-sm max-w-[450px]">
                        A brief history of my professional background and the expertise I&apos;ve gained along the way.
                    </p>
                </div>

                {/* Accordion List */}
                <div className="grid gap-4 w-full">
                    {experiences.map((exp, index) => {
                        const isOpen = openIndex === index;
                        
                        return (
                            <div 
                                key={index} 
                                className={cn(
                                    "group rounded-2xl border transition-all duration-500 overflow-hidden cursor-pointer",
                                    isOpen 
                                        ? "bg-secondary/20 border-primary/30 shadow-lg translate-y-[-2px]" 
                                        : "bg-card hover:border-primary/20 hover:bg-secondary/10 hover:translate-y-[-1px]"
                                )}
                                onClick={() => toggle(index)}
                            >
                                <div className="w-full px-6 py-5 flex items-center justify-between text-left select-none">
                                    <div className="space-y-1">
                                        <h3 className={cn(
                                            "text-lg font-bold transition-colors duration-300",
                                            isOpen ? "text-primary" : "text-foreground group-hover:text-primary/80"
                                        )}>
                                            {exp.title}
                                        </h3>
                                        <p className="text-[11px] font-medium text-muted-foreground flex items-center gap-2">
                                            {exp.company} <span className="text-primary/30">•</span> <span className="uppercase tracking-widest font-black opacity-80">{exp.period}</span>
                                        </p>
                                    </div>
                                    
                                    <div className={cn(
                                        "p-2 rounded-full transition-all duration-300",
                                        isOpen ? "bg-primary text-primary-foreground rotate-180" : "bg-secondary text-muted-foreground"
                                    )}>
                                        <ChevronDown className="h-4 w-4" />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className={cn(
                                    "grid transition-all duration-500 ease-in-out",
                                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                )}>
                                    <div className="overflow-hidden">
                                        <div className="px-6 pb-6 pt-2">
                                            <div className="p-4 rounded-xl bg-background/40 border border-border/50 backdrop-blur-md">
                                                <div className="text-xs md:text-sm text-muted-foreground leading-relaxed flex gap-3">
                                                    <Sparkles className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                                    <span>{exp.description}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Section>
    );
}