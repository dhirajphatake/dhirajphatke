import { Card } from "@/components/ui/card"

export function About() {
  return (
    <section id="about" className="py-20 sm:py-32">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">About Me</h2>

        <Card className="glass-card p-8 sm:p-12 space-y-6">
          <p className="text-lg text-muted-foreground leading-relaxed">
            I&apos;m a dedicated Software QA Automation Engineer with a strong passion for ensuring software quality and
            reliability. My expertise spans across automated testing, test framework development, and software
            development, allowing me to bridge the gap between quality assurance and engineering.
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Currently working as a QA Automation Engineer, I specialize in building scalable test automation frameworks
            using tools like Selenium, Cypress, and Playwright. My software development background enables me to write
            efficient, maintainable test scripts and contribute to the development process when needed.
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed">
            I believe in a quality-first approach, combining manual testing insights with automated solutions to deliver
            robust applications. When I&apos;m not testing or coding, I&apos;m exploring new testing tools, contributing
            to QA communities, or working on automation projects that improve software delivery.
          </p>
        </Card>
      </div>
    </section>
  )
}
