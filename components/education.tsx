import { Card } from "@/components/ui/card"
import { GraduationCap, Calendar } from "lucide-react"

const education = [
  {
    degree: "Master's of Computer Science",
    institution: "Fergusson College, Pune",
    period: "2022 - 2024",
    description:
      "Holding a Master's degree in Computer Science with a focus on software engineering. Graduated with honors, maintaining a strong GPA throughout the program. Actively participated in coding competitions and contributed to open-source projects.",
    achievements: ["Graduated with honors", ],
  },
  {
    degree: "Bachelor's Computer Science",
    institution: "Savitribai Phule Pune University, Pune",
    period: "2019 - 2022",
    description:
      "Graduated with honors. Focused on software engineering, algorithms, and web development. Active member of coding club and hackathon participant.",
    achievements: ["Graduated with honors", ],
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
