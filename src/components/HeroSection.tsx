import { Button } from "@/components/ui/button";
import { ArrowDown, Mail } from "lucide-react";

const FloatingDot = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <div className={`absolute w-2 h-2 rounded-full bg-primary/40 animate-float ${className}`} style={style} />
);

const HeroSection = () => {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Floating dots */}
      <FloatingDot className="top-1/4 left-[10%]" />
      <FloatingDot className="top-1/3 right-[15%] animation-delay-1000" style={{ animationDelay: "1s" }} />
      <FloatingDot className="bottom-1/4 left-[30%]" style={{ animationDelay: "2s" }} />
      <FloatingDot className="top-[60%] right-[25%]" style={{ animationDelay: "3s" }} />
      <FloatingDot className="top-[20%] right-[40%]" style={{ animationDelay: "4s" }} />

      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="space-y-6" style={{ animation: "fade-in-up 0.6s ease-out forwards" }}>
            <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium">
              📊 Data Analyst
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              Transforming Raw Data into{" "}
              <span className="neon-text">Actionable Business Insights.</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg">
              Aspiring Data Analyst specializing in <span className="text-foreground font-medium">Python</span>,{" "}
              <span className="text-foreground font-medium">SQL</span>, and{" "}
              <span className="text-foreground font-medium">Power BI</span>. Building end-to-end data pipelines
              and interactive dashboards.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button size="lg" className="neon-glow" onClick={() => scrollTo("projects")}>
                <ArrowDown className="mr-2 h-4 w-4" />
                View My Work
              </Button>
              <Button size="lg" variant="outline" className="border-primary/40 text-primary hover:bg-primary/10" onClick={() => scrollTo("contact")}>
                <Mail className="mr-2 h-4 w-4" />
                Contact Me
              </Button>
            </div>
          </div>

          {/* Right — data illustration */}
          <div className="hidden lg:flex justify-center items-center relative">
            <div className="relative w-80 h-80">
              {/* Animated rings */}
              <div className="absolute inset-0 rounded-full border border-primary/20 animate-pulse-glow" />
              <div className="absolute inset-4 rounded-full border border-primary/15" style={{ animationDelay: "1s" }} />
              <div className="absolute inset-8 rounded-full border border-primary/10" style={{ animationDelay: "2s" }} />

              {/* Center icon cluster */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-card neon-border p-8 rounded-2xl">
                  <div className="grid grid-cols-3 gap-3">
                    {["SQL", "PY", "BI", "ETL", "📈", "🧮", "Git", "📊", "🔍"].map((s, i) => (
                      <div
                        key={i}
                        className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-xs font-bold text-primary"
                      >
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
