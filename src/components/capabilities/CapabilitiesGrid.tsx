import { ArrowUpRight, ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";
import { capabilityPillars, CapabilityPillar } from "@/data/capabilities-data";
import { useState } from "react";
import { cn } from "@/lib/utils";

const CapabilityCard = ({ cap }: { cap: CapabilityPillar }) => {
    const [openTopic, setOpenTopic] = useState<number | null>(null);

    return (
        <div className="group relative overflow-hidden rounded-3xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 flex flex-col h-full">
            {/* Header / Summary Section */}
            <div className="p-4 pb-0 relative z-10 flex-grow-0 bg-primary text-primary-foreground border-b border-white/20">
                <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform duration-500 shrink-0">
                    <cap.icon className="w-5 h-5 text-white transition-colors" />
                </div>

                <h3 className="text-base md:text-lg font-bold text-white mb-1 min-h-[3rem] flex items-center">
                    {cap.title}
                </h3>

                <p className="text-blue-100/90 text-xs leading-relaxed mb-4 line-clamp-2 min-h-[2rem]">
                    {cap.punchline}
                </p>
            </div>

            {/* Accordion Topics */}
            <div className="px-5 pt-4 pb-5 space-y-2 flex-grow">
                {cap.topics.map((topic, idx) => {
                    const isOpen = openTopic === idx;
                    return (
                        <div key={idx} className={cn(
                            "rounded-xl border transition-all duration-300 overflow-hidden",
                            isOpen ? "bg-muted/30 border-primary/20" : "bg-transparent border-transparent hover:bg-muted/20"
                        )}>
                            <button
                                onClick={() => setOpenTopic(isOpen ? null : idx)}
                                className="w-full flex items-center justify-between p-3 text-left group/btn"
                            >
                                <div className="flex items-center gap-3">
                                    <div className={cn(
                                        "w-1.5 h-1.5 rounded-full transition-colors",
                                        isOpen ? "bg-primary" : "bg-muted-foreground/30 group-hover/btn:bg-primary/50"
                                    )} />
                                    <span className={cn(
                                        "text-base font-semibold transition-colors",
                                        isOpen ? "text-primary" : "text-foreground/80 group-hover/btn:text-primary"
                                    )}>
                                        {topic.title}
                                    </span>
                                </div>
                                {isOpen ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-muted-foreground/50 group-hover/btn:text-primary/70" />}
                            </button>

                            <div className={cn(
                                "transition-all duration-300 ease-in-out overflow-hidden bg-white/50 dark:bg-black/50",
                                isOpen ? "max-h-[1500px] opacity-100 border-t border-primary/10" : "max-h-0 opacity-0"
                            )}>
                                <div className="p-4 pt-3 space-y-6">
                                    {/* Advanced Capabilities */}
                                    {topic.capabilities && topic.capabilities.length > 0 && (
                                        <div>
                                            <h4 className="text-xs font-bold text-foreground/80 uppercase tracking-wider mb-3 flex items-center gap-2">
                                                <div className="w-1 h-3 bg-primary rounded-full" />
                                                Advanced Capabilities
                                            </h4>
                                            <ul className="space-y-3">
                                                {topic.capabilities.map((item, itemIdx) => (
                                                    <li key={itemIdx} className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2.5">
                                                        <span className="mt-1.5 w-1 h-1 rounded-full bg-primary/40 shrink-0" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Critical Deployment Scenarios */}
                                    {topic.scenarios && topic.scenarios.length > 0 && (
                                        <div className="pt-2">
                                            <h4 className="text-xs font-bold text-foreground/80 uppercase tracking-wider mb-3 flex items-center gap-2">
                                                <div className="w-1 h-3 bg-red-500 rounded-full" />
                                                Critical Deployment Scenarios
                                            </h4>
                                            <ul className="space-y-3">
                                                {topic.scenarios.map((item, itemIdx) => (
                                                    <li key={itemIdx} className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2.5">
                                                        <CheckCircle2 className="w-4 h-4 text-primary/60 mt-0.5 shrink-0" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -mr-8 -mt-8 pointer-events-none" />
        </div>
    );
};

export const CapabilitiesGrid = () => {
    return (
        <>
            <div className="text-center mb-12">
                <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Core Operational Pillars</h3>
                <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                {capabilityPillars.map((cap, index) => (
                    <CapabilityCard key={index} cap={cap} />
                ))}
            </div>
        </>
    );
};
