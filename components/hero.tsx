import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, ArrowDown, User } from "lucide-react"
import Image from "next/image"
import profile from "@/public/dhiraj profile.jpg"
export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-5xl mx-auto text-center space-y-8 px-4">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="glass-card w-48 h-48 rounded-full p-1.5">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-primary/20 bg-muted/30 flex items-center justify-center">
                {/* <User className="w-20 h-20 text-muted-foreground/40" /> */}
                <Image src={profile} alt="dhiraj profile" width={300} height={300} className=""/>
              </div>
            </div>
            {/* Decorative ring */}
            <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-pulse"></div>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            Hi, I&apos;m <span className="text-primary">Dhiraj Phatake</span>
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground text-balance">
            Software QA Automation Engineer & Developer
          </p>
        </div>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
          Specialized in building robust test automation frameworks and ensuring software quality. Combining QA
          expertise with software development skills to deliver reliable, high-quality applications.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            View My Work
          </Button>
          <Button size="lg" variant="outline" className="glass-card border-border bg-transparent">
            Download Resume
          </Button>
        </div>

        <div className="flex items-center justify-center gap-4 pt-4">
          <Button size="icon" variant="ghost" className="hover:text-primary transition-colors">
            <Github className="w-5 h-5" />
            <span className="sr-only">GitHub</span>
          </Button>
          <Button size="icon" variant="ghost" className="hover:text-primary transition-colors">
            <Linkedin className="w-5 h-5" />
            <span className="sr-only">LinkedIn</span>
          </Button>
          <Button size="icon" variant="ghost" className="hover:text-primary transition-colors">
            <Mail className="w-5 h-5" />
            <span className="sr-only">Email</span>
          </Button>
        </div>

        <div className="pt-12 animate-bounce">
          <ArrowDown className="w-6 h-6 mx-auto text-muted-foreground" />
        </div>
      </div>
    </section>
  )
}
