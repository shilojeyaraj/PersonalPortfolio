import { Card, CardContent } from "@/components/ui/card"
import { Code, Palette, Zap } from "lucide-react"

export function About() {
  const skills = [
    {
      icon: <Code className="w-8 h-8 text-primary" />,
      title: "Development",
      description: "Full-stack development with modern frameworks and technologies",
    },
    {
      icon: <Palette className="w-8 h-8 text-primary" />,
      title: "Design",
      description: "Creating beautiful and intuitive user interfaces and experiences",
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Performance",
      description: "Optimizing applications for speed, scalability, and user satisfaction",
    },
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            I'm a dedicated developer with a passion for creating innovative solutions that bridge the gap between
            design and functionality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">My Journey</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              With a strong foundation in computer science and years of hands-on experience, I specialize in building
              scalable web applications and creating seamless user experiences.
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              I believe in the power of clean code, thoughtful design, and continuous learning. Every project is an
              opportunity to push boundaries and deliver exceptional results.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or
              sharing knowledge with the developer community.
            </p>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
              <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center">
                <Code className="w-16 h-16 text-primary" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">{skill.icon}</div>
                <h4 className="text-xl font-semibold text-foreground mb-2">{skill.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{skill.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
