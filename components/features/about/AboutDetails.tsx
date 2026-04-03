import { Section } from "@/components/common/Section";
import { User, MapPin, Mail, Phone, Calendar, GraduationCap, Info } from "lucide-react";

export function AboutDetails() {
    const info = [
        { 
            icon: <User className="size-4" />, 
            label: "Full Name", 
            value: "Argie D. Antipala" 
        },
        { 
            icon: <MapPin className="size-4" />, 
            label: "Location", 
            value: "Cebu, Philippines" 
        },
        { 
            icon: <Mail className="size-4" />, 
            label: "Email", 
            value: "aj.boyas3@gmail.com" 
        },
        { 
            icon: <Phone className="size-4" />, 
            label: "Phone", 
            value: "09168291037" 
        },
        { 
            icon: <GraduationCap className="size-4" />, 
            label: "Education", 
            value: "3rd Year BSIT" 
        },
        { 
            icon: <Calendar className="size-4" />, 
            label: "Availability", 
            value: "Incoming Intern / OJT" 
        },
    ];

    return (
        <Section className="py-20 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/5 rounded-full blur-[100px] -z-10" />

            <div className="container max-w-3xl mx-auto space-y-12">
                
                {/* Section Header */}
                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20 shadow-sm">
                        <Info className="h-3.5 w-3.5 text-primary" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                            Profile
                        </span>
                    </div>
                    <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                        Details
                    </h2>
                    <div className="h-1.5 w-12 rounded-full bg-primary/20" />
                </div>

                {/* Info Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {info.map((item, index) => (
                        <div 
                            key={index} 
                            className="flex items-center gap-5 p-6 rounded-3xl border bg-card/40 backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:bg-secondary/10 group"
                        >
                            {/* Icon Wrapper */}
                            <div className="flex items-center justify-center size-12 rounded-2xl bg-secondary text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-inner">
                                {item.icon}
                            </div>

                            {/* Label & Value */}
                            <div className="flex flex-col gap-0.5">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                                    {item.label}
                                </span>
                                <span className="text-sm font-bold text-foreground tracking-tight">
                                    {item.value}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}