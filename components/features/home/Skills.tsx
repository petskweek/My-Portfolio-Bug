import { CheckCircle2, Code2, Terminal, Wrench, Sparkles } from "lucide-react";
import { Section } from "@/components/common/Section";

export function Skills() {
    const skills = [
        { 
            name: "Frontend", 
            icon: <Code2 className="h-5 w-5 text-blue-500" />,
            items: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
            description: "Building responsive and interactive user interfaces."
        },
        { 
            name: "Backend", 
            icon: <Terminal className="h-5 w-5 text-green-500" />,
            items: ["Node.js", "Express", "GraphQL", "PostgreSQL", "Redis"],
            description: "Designing scalable server-side logic and databases."
        },
        { 
            name: "Tools", 
            icon: <Wrench className="h-5 w-5 text-orange-500" />,
            items: ["Git", "Docker", "VS Code", "Premiere Pro"],
            description: "Utilizing industry-standard tools for productivity."
        },
    ];

    return (
        <Section id="skills" className="relative py-24 overflow-hidden">
            {/* Ambient Background background */}
            <div className="absolute top-1/2 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-primary/5 blur-[120px] rounded-full" />

            <div className="container px-6 lg:px-20 space-y-16">
                {/* Heading Area */}
                <div className="text-center md:text-left space-y-4 max-w-2xl">
                    <div className="flex items-center justify-center md:justify-start gap-2 text-primary font-medium tracking-wider uppercase text-xs">
                        <Sparkles className="h-4 w-4" />
                        Stack
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Skills & Technologies</h2>
                    <p className="text-muted-foreground text-lg">
                        A curated list of technologies I work with daily to bring modern web applications to life.
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {skills.map((skill) => (
                        <div 
                            key={skill.name} 
                            className="group relative p-8 bg-card/50 backdrop-blur-sm rounded-3xl border transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5"
                        >
                            {/* Card Content */}
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 rounded-2xl bg-secondary group-hover:scale-110 transition-transform duration-500">
                                        {skill.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold">{skill.name}</h3>
                                </div>
                                
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {skill.description}
                                </p>

                                <div className="flex flex-wrap gap-2 pt-2">
                                    {skill.items.map((item) => (
                                        <div 
                                            key={item} 
                                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/50 border text-xs font-medium transition-colors group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/20"
                                        >
                                            <CheckCircle2 className="h-3 w-3" />
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Hover Decorative Line */}
                            <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}