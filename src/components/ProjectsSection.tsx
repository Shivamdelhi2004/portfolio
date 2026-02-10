import { Badge } from "@/components/ui/badge";

const projects = [
  {
    idx: "01",
    title: "Vendor Performance Analysis",
    tech: ["Python", "SQL", "Power BI"],
    desc: "Built an end-to-end pipeline to analyze vendor performance. Conducted hypothesis testing to confirm profit-margin differences and created interactive dashboards to track KPIs like sales contribution and stock turnover.",
    github: "https://github.com/Shivamdelhi2004/End_To_End_Project",
  },
  {
    idx: "02",
    title: "Netflix Movie Data Analysis",
    tech: ["Python", "Pandas", "Seaborn"],
    desc: "Analyzed 8,000+ titles to uncover trends in genres and release years. Performed extensive data cleaning and EDA to identify growth trends in movies vs. TV shows.",
    github: "https://github.com/Shivamdelhi2004/NetFlix_Movies_Data_Analysis",
  },
  {
    idx: "03",
    title: "World Layoffs Data Analysis",
    tech: ["SQL"],
    desc: "Analyzed global layoff data across 30+ countries. Used SQL CTEs, window functions, and aggregations to rank industries and companies by layoff impact while handling complex raw data issues.",
    github: "https://github.com/Shivamdelhi2004/sql_project_file",
  },
  {
    idx: "04",
    title: "Ecommerce Sales Dashboard",
    tech: ["Power BI"],
    desc: "Built comprehensive KPI cards tracking sales, profit, and AOV. Identified top customers and profitable sub-categories to support targeted marketing decisions.",
    github: "https://github.com/Shivamdelhi2004/excel_project_file",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-24 relative">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
        Featured <span className="neon-text">Projects</span>
      </h2>
      <div className="w-16 h-1 bg-primary rounded-full mb-12" />

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <div
            key={p.idx}
            className="glass-card neon-border p-6 group hover:-translate-y-1 hover:shadow-[0_0_40px_hsl(190_100%_50%/0.15)] transition-all duration-300"
          >
            <span className="text-4xl font-black text-primary/20 group-hover:text-primary/40 transition-colors">
              {p.idx}
            </span>
            <h3 className="text-xl font-bold text-foreground mt-2 mb-3">{p.title}</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {p.tech.map((t) => (
                <Badge key={t} variant="outline" className="border-primary/40 text-primary text-xs">
                  {t}
                </Badge>
              ))}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            <button onClick={() => window.open(p.github, "_blank")}
                  className="mt-4 px-4 py-2 bg-white text-black rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">Github
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
