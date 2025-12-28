import { CapabilitiesHero } from "./capabilities/CapabilitiesHero";
import { CapabilitiesGrid } from "./capabilities/CapabilitiesGrid";

export const Capabilities = () => {
  return (
    <section id="capabilities" className="pb-24 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.15)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.15)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]" />

      <CapabilitiesHero />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <CapabilitiesGrid />
      </div>
    </section>
  );
};
