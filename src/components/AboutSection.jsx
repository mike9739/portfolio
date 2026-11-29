export const AboutSection = () => {
    return <section id="about" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                About <span className="text-primary">Me</span>
            </h2>

            <div className="space-y-6 text-center">
                <h3 className="text-2xl font-semibold">
                    Senior Software Engineer
                </h3>
                <p className="text-muted-foreground">
                My expertise lies in PHP (Laravel), Python (Django), and JavaScript, and I’ve built scalable, high-performance web applications for diverse industries. Currently at 3Pillar Global, I lead a team transforming an MVP into a robust, production-ready product for clients in the financial industry — now used by multiple firms. At Justia, I led projects like a REST API for personalized newsletter suggestions, which boosted subscriber growth by 200%, and a mass email system that streamlined marketing campaigns. Earlier roles at SMT and Qubit Studio Digital allowed me to develop ERPs, internal tools, and laboratory management software, collaborating closely with clients to deliver tailored solutions.
                </p>
                <p className="text-muted-foreground">
                Beyond coding, I’m passionate about leveraging technology to solve real-world problems—whether automating workflows, integrating AI for case summaries, or optimizing databases. My background as a Computer Systems Engineer from Universidad De Guanajuato, combined with fluency in English and German, equips me to thrive in global teams. I’m always eager to take on challenges that push the boundaries of what’s possible with clean, efficient code. Let’s connect and build something great together!                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                    <a href="#contact" className="cosmic-button">Get In Touch</a>
                </div>
            </div>
        </div>
    </section>
}
