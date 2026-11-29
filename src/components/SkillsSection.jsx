import { Cloud, Database, Monitor, Server, Sparkles } from "lucide-react";

const skillGroups = [
  {
    title: "Backend",
    icon: Server,
    skills: ["PHP", "Laravel", "Python", "Django (DRF)", "FastAPI", "Node.js"],
  },
  {
    title: "Frontend",
    icon: Monitor,
    skills: ["JavaScript", "React", "Vue"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: ["Docker", "AWS S3", "AWS EC2", "Git / GitHub"],
  },
];

export const SkillSection = () => {
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Technical <span className="text-primary">Skills</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
          The technologies I use to build scalable, production-ready software.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="bg-card p-6 rounded-lg shadow-xs card-hover text-left"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-semibold text-lg">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm font-medium rounded-full bg-secondary text-secondary-foreground border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* AI Tools */}
        <div className="mt-8 bg-card p-6 rounded-lg shadow-xs card-hover text-left">
          <div className="flex items-center gap-3 mb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-semibold text-lg">AI Tools & Prompt Engineering</h3>
              <p className="text-sm text-muted-foreground">
                Leveraging LLMs to accelerate development and automate workflows.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Claude", "OpenAI", "Kimi", "DeepSeek"].map((tool) => (
              <span
                key={tool}
                className="px-3 py-1.5 text-sm font-medium rounded-full bg-secondary text-secondary-foreground border border-border"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
