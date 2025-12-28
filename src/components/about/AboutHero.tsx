import aboutHeroBg from "../../assets/about-hero-bg.jpg";

export const AboutHero = () => {
    return (
        <div className="relative min-h-[70vh] flex items-center justify-center py-32 overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center bg-fixed scale-105 animate-slow-zoom" style={{ backgroundImage: `url(${aboutHeroBg})` }} />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-background" />

            <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center max-w-5xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-8 animate-fade-in-up">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-sm font-medium text-white/90 tracking-wide uppercase">Since 1985</span>
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-8 leading-tight animate-fade-in-up delay-100">
                    Securing the <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-primary animate-gradient-x">Future of Business</span>
                </h1>

                <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-12 font-light animate-fade-in-up delay-200">
                    We are more than a security company. We are your strategic partner in risk management, protecting your assets, people, and reputation with unwavering dedication.
                </p>
            </div>
        </div>
    );
};
