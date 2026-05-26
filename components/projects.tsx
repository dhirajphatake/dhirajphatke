import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, GraduationCap, User, Briefcase } from "lucide-react"

const projects = [
  {
    title: "sdetqa.com",
    type: "Personal Project",
    projectCategory: "Self Learning",
    categoryIcon: User,
    description:
      "Free online tutorials for SDET, QA engineers, and automation testers with code examples and practice tests.",
    image: "/test-automation-framework-dashboard.jpg",
    technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "CI/CD", "GitHub", "Next.js"],
    github: "#",
    demo: "https://sdetqa.com/",
  },
  {
    title: "Refurbished Marketplace",
    type: "College Project",
    projectCategory: "Master's Degree",
    categoryIcon: GraduationCap,
    description:
      "E-commerce platform for buying and selling refurbished electronics. Features user authentication, product listings. Admin dashboard for managing inventory and orders.",
    image: "/api-testing-dashboard.png",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Node.js", "Express", "MongoDB", "React"],
    github: "https://github.com/dhirajphatake/MERN_Project_Refurbished_Marketplace",
    demo: "https://mern-refurbished-marketplace.onrender.com",
  },
  {
    title: "Insurance Policy Maintaince Project",
    type: "College Project",
    projectCategory: "Master's Degree",
    categoryIcon: Briefcase,
    description:
      "This project provides a user-friendly interface for insurance companies to maintain and organize their policy-related data efficiently. It enables insurance agents, administrators, and customers to access and manage policies, premiums, claims, and other policy-related information in a centralized system.",
    image: "/mobile-testing-framework.jpg",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL", "jQuery"],
    github: "https://github.com/dhirajphatake/Insurance_Policy_Maintaince_Project",
    demo: "#",
  },
  {
    title: "Pre-Placement Activity",
    type: "College Project",
    projectCategory: "Master's Degree",
    categoryIcon: GraduationCap,
    description:
      "This project is designed to assist students in their pre-placement activities by providing a comprehensive platform for interview preparation, resume building, and skill development. It offers a range of resources and tools to help students enhance their employability and succeed in their job search.",
    image: "/test-management-dashboard.png",
    technologies: ["HTML", "CSS", "JavaScript", "JQuery", "PHP", "MySQL"],
    github: "#",
    demo: "#",
  },
  {
    title: "Covid Vaccine Tracker System",
    type: "College Project",
    projectCategory: "Bachelor's Degree",
    categoryIcon: User,
    description:
      "Load and performance testing tool for web applications. Generates detailed performance metrics and bottleneck analysis.",
    image: "/performance-testing-tool.jpg",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL", "jQuery"],
    github: "https://github.com/dhirajphatake/Covid_Vaccine_Tracker_System",
    demo: "#",
  },
  {
    title: "Bug Tracking System",
    type: "College Project",
    projectCategory: "Master's Degree",
    categoryIcon: GraduationCap,
    description:
      "Custom bug tracking and project management system with workflow automation. Integrates with popular CI/CD tools.",
    image: "/bug-tracking-system.jpg",
    technologies: ["Next.js", "PostgreSQL", "TypeScript", "REST API"],
    github: "#",
    demo: "#",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">Projects</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A collection of projects from my academic journey, client work, and personal learning
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.categoryIcon
            return (
              <Card
                key={index}
                className="glass-card overflow-hidden group hover:border-primary/50 transition-all duration-300"
              >
                <div className="aspect-video relative overflow-hidden bg-secondary/20">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">{project.type}</Badge>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <IconComponent className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-primary">{project.projectCategory}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="border-border">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
