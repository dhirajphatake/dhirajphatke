import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, GraduationCap, User, Briefcase } from "lucide-react"

const projects = [
  {
    title: "E2E Test Automation Framework",
    type: "Personal Project",
    projectCategory: "Self Learning",
    categoryIcon: User,
    description:
      "Comprehensive test automation framework for web applications using Cypress and TypeScript. Includes parallel execution, custom commands, and detailed reporting.",
    image: "/test-automation-framework-dashboard.jpg",
    technologies: ["Cypress", "TypeScript", "GitHub Actions", "Allure Reports"],
    github: "#",
    demo: "#",
  },
  {
    title: "API Testing Suite",
    type: "College Project",
    projectCategory: "Bachelor's Degree",
    categoryIcon: GraduationCap,
    description:
      "Automated API testing framework with comprehensive test coverage for RESTful APIs. Includes authentication, validation, and performance testing.",
    image: "/api-testing-dashboard.png",
    technologies: ["Postman", "Newman", "JavaScript", "CI/CD"],
    github: "#",
    demo: "#",
  },
  {
    title: "Mobile App Automation",
    type: "Personal Project",
    projectCategory: "Client Project",
    categoryIcon: Briefcase,
    description:
      "Cross-platform mobile automation solution using Appium for a client. Supports both iOS and Android with reusable test components.",
    image: "/mobile-testing-framework.jpg",
    technologies: ["Appium", "Python", "Pytest", "BDD"],
    github: "#",
    demo: "#",
  },
  {
    title: "Test Management Dashboard",
    type: "College Project",
    projectCategory: "Bachelor's Degree",
    categoryIcon: GraduationCap,
    description:
      "Full-stack web application for managing test cases, test runs, and generating reports. Built with React and Node.js.",
    image: "/test-management-dashboard.png",
    technologies: ["React", "Node.js", "MongoDB", "Chart.js"],
    github: "#",
    demo: "#",
  },
  {
    title: "Performance Testing Tool",
    type: "Personal Project",
    projectCategory: "Self Learning",
    categoryIcon: User,
    description:
      "Load and performance testing tool for web applications. Generates detailed performance metrics and bottleneck analysis.",
    image: "/performance-testing-tool.jpg",
    technologies: ["JMeter", "Python", "Grafana", "Docker"],
    github: "#",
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
