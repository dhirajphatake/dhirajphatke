import { Card } from "@/components/ui/card"
import { GraduationCap, Calendar } from "lucide-react"

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University Name",
    period: "2018 - 2022",
    description:
      "Graduated with honors. Focused on software engineering, algorithms, and web development. Active member of coding club and hackathon participant.",
    achievements: ["GPA: 3.8/4.0", "Dean's List all semesters", "Winner of University Hackathon 2021"],
  },
  {
    degree: "High School Diploma",
    institution: "High School Name",
    period: "2014 - 2018",
    description:
      "Strong foundation in mathematics and sciences. Participated in various coding competitions and science fairs.",
    achievements: ["Valedictorian", "National Honor Society Member", "Regional Coding Competition Winner"],
  },
]

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-32">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Education</h2>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <Card key={index} className="glass-card p-6 sm:p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div className="space-y-1">
                  <h3 className="text-xl font-semibold text-foreground">{edu.degree}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <GraduationCap className="w-4 h-4" />
                    <span>{edu.institution}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{edu.period}</span>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">{edu.description}</p>

              <div className="pt-2">
                <h4 className="text-sm font-semibold text-foreground mb-2">Achievements</h4>
                <ul className="space-y-1">
                  {edu.achievements.map((achievement, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
