import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Test Automation",
    skills: ["Selenium", "Cypress", "Playwright", "Jest", "Pytest", "TestNG", "Appium"],
  },
  {
    title: "Programming & Development",
    skills: ["JavaScript", "Python", "TypeScript", "Java", "React", "Next.js", "Node.js"],
  },
  {
    title: "QA & Testing Tools",
    skills: ["Postman", "JMeter", "Jenkins", "GitHub Actions", "Allure Reports", "BDD/Cucumber"],
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "Docker", "AWS", "SQL", "REST APIs", "CI/CD", "Agile/Scrum"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Skills & Technologies</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <Card key={category.title} className="glass-card p-6 space-y-4">
              <h3 className="text-xl font-semibold text-primary">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-secondary/50 hover:bg-secondary/70 text-secondary-foreground transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
