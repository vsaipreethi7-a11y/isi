import { useEffect, useState, useRef } from "react";
import { statsData } from "@/data/capabilities-data";

const AnimatedCounter = ({ value, suffix, prefix }: { value: string; suffix: string; prefix?: string }) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const targetValue = parseInt(value.replace(/[^0-9]/g, ''));

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    const duration = 2000;
                    const startTime = Date.now();

                    const animate = () => {
                        const elapsed = Date.now() - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const easeOut = 1 - Math.pow(1 - progress, 3);
                        setCount(Math.floor(easeOut * targetValue));

                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        }
                    };
                    animate();
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [targetValue]);

    return (
        <div ref={ref} className="text-4xl lg:text-5xl font-bold text-white mb-2">
            {prefix}{count.toLocaleString()}{suffix}
        </div>
    );
};

export const CapabilitiesHero = () => {
    return (
        <div className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden mb-24">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
                    alt="Security Operations Center"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background/90" />
            </div>

            <div className="relative z-10 px-8 py-24 md:py-32 flex flex-col items-center">
                <div className="text-center max-w-4xl mx-auto">
                    <span className="inline-block px-4 py-1.5 text-xs font-semibold text-primary uppercase tracking-wider bg-primary/20 backdrop-blur-sm rounded-full mb-6 border border-primary/30">
                        Security Capabilities – ISI
                    </span>
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-tight drop-shadow-xl">
                        Protecting what matters through <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">intelligence-led operations.</span>
                    </h2>
                    <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light drop-shadow-md">
                        ISI delivers integrated, intelligence-driven security solutions for high-risk, mission-critical environments. Our services combine elite human expertise with advanced AI, automation, and cyber-physical convergence to proactively manage complex threat landscapes.
                    </p>
                </div>


            </div>
        </div>
    );
};
