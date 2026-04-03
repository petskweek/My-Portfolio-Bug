"use client";

import { useState } from "react";
import { PROJECTS } from "@/constants/project";
import { ProjectCard } from "@/components/common/ProjectCard";
import { Section } from "@/components/common/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, LayoutGrid } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map(p => p.category)))];

export function ProjectList() {
    const [filter, setFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredProjects = PROJECTS.filter((project) => {
        const matchesCategory = filter === "All" || project.category === filter;
        const matchesSearch =
            project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

        return matchesCategory && matchesSearch;
    });

    return (
        <Section className="relative py-20 min-h-screen">
            {/* Soft Ambient Background Blobs */}
            <div className="absolute top-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
            <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-[100px]" />

            <div className="container max-w-6xl space-y-16">
                {/* Header Section */}
                <div className="flex flex-col items-center text-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold uppercase tracking-wider text-primary">
                        <LayoutGrid className="h-3 w-3" /> Portfolio
                    </div>
                    <SectionHeading 
                        title="All Projects" 
                        description="A collection of projects I've built, ranging from web applications to mobile apps and more." 
                    />
                </div>
                
                {/* Modernized Filter & Search Bar */}
                <div className="sticky top-20 z-30 p-2 rounded-2xl bg-background/60 backdrop-blur-xl border shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="flex flex-wrap items-center gap-1 p-1">
                        {CATEGORIES.map((category) => (
                            <Button
                                key={category}
                                variant={filter === category ? "default" : "ghost"}
                                onClick={() => setFilter(category || "All")}
                                size="sm"
                                className={`rounded-xl px-5 transition-all ${
                                    filter === category 
                                    ? "shadow-md shadow-primary/20" 
                                    : "hover:bg-primary/5 text-muted-foreground"
                                }`}
                            >
                                {category}
                            </Button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-72 group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                        <Input
                            placeholder="Search projects..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 h-11 bg-background/50 border-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-primary rounded-xl transition-all"
                        />
                    </div>
                </div>

                {/* Grid Layout - 2 Columns */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {filteredProjects.length > 0 ? (
                        filteredProjects.map((project, index) => (
                            <div 
                                key={index} 
                                className="group relative transition-all duration-500 hover:-translate-y-2"
                            >
                                {/* Subtle Glow behind card on hover */}
                                <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                                
                                <div className="relative">
                                    <ProjectCard project={project} />
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full flex flex-col items-center justify-center py-24 space-y-4 rounded-3xl border-2 border-dashed border-muted">
                            <div className="p-4 bg-muted/50 rounded-full">
                                <Search className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <p className="text-muted-foreground font-medium">
                                No projects found matching your criteria.
                            </p>
                            <Button variant="link" onClick={() => {setFilter("All"); setSearchQuery("");}}>
                                Clear all filters
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </Section>
    );
}