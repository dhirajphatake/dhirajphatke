import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Clock } from "lucide-react"

const experiences = [
  {
    title: "Software QA Automation Engineer",
    company: "FDS Infotech Pvt Ltd, Pune",
    type: "Full-time",
    period: "2024 - Present",
    description:
      "Design and implement comprehensive test automation frameworks for web and mobile applications. Lead automation initiatives, reducing manual testing time by 60%. Collaborate with development teams to ensure quality throughout the SDLC.",
    skills: ["Playwright", "JavaScript", "TypeScript", "CI/CD", "GitHub", "API Testing", "Agile", "Manual Testing", "Regression Testing", "Test Case Design", "Bug Tracking", "Integration Testing", "Unit Testing", "Cross-browser Testing"],
  },
  {
    title: "Web Developer",
    company: "A2Z IT Hub, Ahilyanagar",
    type: "Full-time",
    period: "2021 - 2022",
    description:
      "Web Developer at A2Z Infotech also known as A2Z IT Hub. Worked on Driving agency website and Nirmal Dairy website. Responsible for designing, developing, and maintaining websites using HTML, CSS, JavaScript, Bootstrap, JQuery, PHP, and MySQL. Collaborated with cross-functional teams to deliver high-quality web solutions that met client requirements.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "JQuery", "PHP", "Postman", "SQL", "AJAX"],
  },
  {
    title: "Chegg Expert Prpoblem Solver",
    company: "Chegg Expert",
    type: "Remote",
    period: "2021 - Present",
    description:
      "Online problem question solving platform for students. Providing detailed explanations and step-by-step solutions to help students understand complex concepts and improve their academic performance.",
    skills: [""],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-32">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Work Experience</h2>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="glass-card p-6 sm:p-8 space-y-4 hover:border-primary/50 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div className="space-y-1">
                  <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Briefcase className="w-4 h-4" />
                    <span>{exp.company}</span>
                    <Badge variant="outline" className="ml-2">
                      {exp.type}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Clock className="w-4 h-4" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">{exp.description}</p>

              <div className="flex flex-wrap gap-2 pt-2">
                {exp.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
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
