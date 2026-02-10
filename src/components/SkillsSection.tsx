import { Database, BarChart3, Brain, Wrench } from "lucide-react";

const categories = [
  {
    title: "Data Analysis",
    icon: Database,
    skills: ["SQL (CTEs, Joins, Window Fn)", "Python (Pandas, NumPy)", "Excel (Pivot Tables, VLOOKUP)"],
  },
  {
    title: "Visualization & BI",
    icon: BarChart3,
    skills: ["Power BI (DAX, Power Query)", "Matplotlib", "Seaborn"],
  },
  {
    title: "Core Competencies",
    icon: Brain,
    skills: ["ETL Pipelines", "Data Modeling", "Hypothesis Testing", "Statistical Analysis", "Data Cleaning"],
  },
  {
    title: "Developer Tools",
    icon: Wrench,
    skills: ["Git / GitHub", "VS Code", "Jupyter Notebooks"],
  },
];

const SkillsSection = () => (
  <section id="skills" className="py-24 relative">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
        Technical <span className="neon-text">Skills</span>
      </h2>
      <div className="w-16 h-1 bg-primary rounded-full mb-12" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.title}
            className="glass-card neon-border p-6 hover:shadow-[0_0_30px_hsl(190_100%_50%/0.15)] transition-shadow duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <cat.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-3">{cat.title}</h3>
            <ul className="space-y-2">
              {cat.skills.map((s) => (
                <li key={s} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
