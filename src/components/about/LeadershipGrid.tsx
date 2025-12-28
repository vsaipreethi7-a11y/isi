import { directorsData, executiveManagementData, advisorsData } from "@/data/about-data";

export const LeadershipGrid = () => {
    return (
        <div className="py-24">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Board of Directors</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        Guiding our strategic vision with decades of industry expertise.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-32">
                    {directorsData.map((leader, idx) => (
                        <div key={idx} className="group relative overflow-hidden rounded-3xl aspect-[3/4] shadow-xl">
                            <img src={leader.img} alt={leader.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                            <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-2xl font-bold text-white mb-1">{leader.name}</h3>
                                <p className="text-primary font-medium mb-3">{leader.role}</p>
                                <p className="text-white/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{leader.bio}</p>
                                <div className="h-1 w-12 bg-primary mt-4 rounded-full group-hover:w-full transition-all duration-500" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Executive Management */}
                <div className="mb-32">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Executive Management</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                            Driving operational excellence and innovation every day.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
                        {executiveManagementData.map((member, idx) => (
                            <div key={idx} className="group relative bg-card/40 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
                                <div className="aspect-[4/5] overflow-hidden">
                                    <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                                </div>
                                <div className="p-4 text-center">
                                    <h3 className="text-lg font-bold text-foreground mb-1">{member.name}</h3>
                                    <p className="text-sm text-primary font-medium">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* External Advisors */}
                <div>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">External Advisors</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                            Strategic counsel from industry pioneers and thought leaders.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {advisorsData.map((advisor, idx) => (
                            <div key={idx} className="flex gap-5 items-start p-6 bg-card/60 backdrop-blur-sm rounded-2xl border border-white/5 hover:border-primary/20 transition-all hover:bg-card/80 group">
                                <img src={advisor.img} alt={advisor.name} className="w-16 h-16 rounded-full object-cover ring-2 ring-primary/20 group-hover:ring-primary/60 transition-all shrink-0" />
                                <div>
                                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">{advisor.name}</h3>
                                    <p className="text-primary/80 text-sm font-semibold mb-2">{advisor.role}</p>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{advisor.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};
