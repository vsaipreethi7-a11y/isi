import { Shield } from "lucide-react";

export const OfferingHero = () => {
    return (
        <section className="relative py-32 lg:py-40 overflow-hidden">
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-background">
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
                {/* Gradient Orbs */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 animate-pulse" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
            </div>

            <div className="container mx-auto px-4 text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/50 backdrop-blur-md border border-primary/20 text-primary text-sm font-bold tracking-widest uppercase mb-8 animate-fade-in-up shadow-sm">
                    <Shield className="w-4 h-4" />
                    Holistic Security Ecosystem
                </div>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-foreground mb-8 tracking-tighter leading-tight animate-fade-in-up delay-100 drop-shadow-sm">
                    Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-primary/60">Protection Stack</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-200">
                    From physical guarding to AI-driven command centers and autonomous data center management. One platform, total control.
                </p>
            </div>
        </section>
    );
};
