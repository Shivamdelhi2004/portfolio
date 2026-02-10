import { GraduationCap, Calendar } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="py-24 relative">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
        About <span className="neon-text">Me</span>
      </h2>
      <div className="w-16 h-1 bg-primary rounded-full mb-12" />

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Bio */}
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            I am an aspiring Data Analyst and B.Tech student in Mathematics and Computing at{" "}
            <span className="text-foreground font-medium">Delhi Technological College</span> (Class of 2026).
          </p>
          <p>
            I specialize in building end-to-end data pipelines and interactive dashboards using Python, SQL,
            and Power BI to derive actionable business insights. My academic background combines strong
            mathematical foundations with practical coding skills.
          </p>
        </div>

        {/* Education card */}
        <div className="glass-card neon-border p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Education</h3>
          </div>

          <div className="space-y-1">
            <p className="text-foreground font-medium">B.Tech in Mathematics and Computing</p>
            <p className="text-muted-foreground">Delhi Technological College</p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 text-primary" />
              Sept 2022 — Jul 2026
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
