import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Clock } from "lucide-react"

const experiences = [
  {
    title: "Software QA Automation Engineer",
    company: "Tech Company",
    type: "Full-time",
    period: "2022 - Present",
    description:
      "Design and implement comprehensive test automation frameworks for web and mobile applications. Lead automation initiatives, reducing manual testing time by 60%. Collaborate with development teams to ensure quality throughout the SDLC.",
    skills: ["Selenium", "Cypress", "Python", "JavaScript", "CI/CD", "API Testing"],
  },
  {
    title: "QA Engineer",
    company: "Software Solutions Inc",
    type: "Full-time",
    period: "2020 - 2022",
    description:
      "Performed manual and automated testing for enterprise applications. Created and maintained test cases, performed regression testing, and contributed to the development of automation frameworks.",
    skills: ["Manual Testing", "Selenium", "TestNG", "JIRA", "Postman", "SQL"],
  },
  {
    title: "Junior Software Developer",
    company: "Digital Agency",
    type: "Part-time",
    period: "2019 - 2020",
    description:
      "Developed web applications using React and Node.js. Collaborated with QA team to fix bugs and improve application quality. Gained valuable experience in full-stack development.",
    skills: ["React", "Node.js", "JavaScript", "MongoDB", "Git"],
  },
  {
    title: "QA Intern",
    company: "Startup Company",
    type: "Part-time",
    period: "2018 - 2019",
    description:
      "Assisted in manual testing of web applications. Wrote test cases, performed exploratory testing, and reported bugs. Learned fundamentals of software testing and quality assurance.",
    skills: ["Manual Testing", "Test Case Writing", "Bug Reporting", "Agile"],
  },
  {
    title: "Chegg Expert Prpoblem Solver",
    company: "Chegg Expert",
    type: "Remote",
    period: "2021 - Present",
    description:
      "Online problem question solving platform",
    skills: ["HTML"],
  },
  {
    title: "Full Stack Developer Intern",
    company: "A2Z IT Hub, Ahilyanagar",
    type: "Intern",
    period: "2021 - 2022",
    description:
      "Full Stack Developer at A2Z Infotech also known as A2Z IT Hub. Worked on Driving agency website and Nirmal Dairy",
    skills: ["HTML", "CSS", "JavaScript", "BootStrap", "JQuery", "PHP", "MySQL"],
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
