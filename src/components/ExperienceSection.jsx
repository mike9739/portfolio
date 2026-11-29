const roles = [
    {
        company: "3Pillar Global",
        role: "Senior Software Engineer",
        period: "July 2025 - Present",
        stack: ["Laravel", "React"],
        description: "Leading a team in transforming an MVP into a robust, production-ready product for clients in the financial industry — a platform now used by multiple firms.",
        current: true,
    },
    {
        company: "Justia",
        role: "Software Engineer II",
        period: "January 2022 - January 2025",
        stack: ["Laravel", "Python", "React"],
        description: "Led projects like a REST API for personalized newsletter suggestions, which boosted subscriber growth by 200%, and a mass email system that streamlined marketing campaigns.",
        current: false,
    },
    {
        company: "Singular Design (Previously SMT)",
        role: "Fullstack Web Developer",
        period: "March 2021 - December 2021",
        stack: ["Laravel", "Django", "React", "Vue"],
        description: "Developed ERPs and internal tools, collaborating closely with clients to deliver tailored solutions.",
        current: false,
    },
    {
        company: "Qubit Studio Digital",
        role: "Fullstack Web Developer",
        period: "December 2019 - March 2021",
        stack: ["Laravel", "Vue"],
        description: "Built laboratory management software tailored to client needs.",
        current: false,
    },
]

export const ExperienceSection = () => {
    return (
        <section id="experience" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-3xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    Professional <span className="text-primary">Experience</span>
                </h2>

                <div className="relative ml-2 md:ml-4 border-l-2 border-primary/30 pl-6 md:pl-10 space-y-10">
                    {roles.map((role, key) => (
                        <div key={key} className="relative">
                            <span className="absolute top-1 h-4 w-4 rounded-full bg-primary ring-4 ring-background -left-[31px] md:-left-[47px]" />
                            <div className="gradient-border p-4 md:p-6 card-hover text-left">
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                                    <h3 className="font-bold text-lg">{role.company}</h3>
                                    <span className="text-sm text-muted-foreground">{role.period}</span>
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <p className="text-primary font-medium">{role.role}</p>
                                    {role.current && (
                                        <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary text-primary-foreground">
                                            Current
                                        </span>
                                    )}
                                </div>
                                {role.description && (
                                    <p className="text-muted-foreground text-sm mt-2">{role.description}</p>
                                )}
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {role.stack.map((tech, techKey) => (
                                        <span key={techKey} className="px-2 py-1 text-xs font-medium rounded-full bg-primary/20 text-secondary-foreground">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
