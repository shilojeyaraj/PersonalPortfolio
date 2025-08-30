"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin, Users } from "lucide-react"

const experiences = [
  {
    title: "Senior UI/UX Designer",
    company: "Tech Innovations Inc.",
    location: "San Francisco, CA",
    duration: "2022 - Present",
    type: "Full-time",
    description:
      "Led design initiatives for mobile and web applications, collaborating with cross-functional teams to deliver user-centered solutions.",
    achievements: [
      "Increased user engagement by 40% through redesigned onboarding flow",
      "Mentored 3 junior designers and established design system standards",
      "Led design sprints for 5+ major product features",
    ],
  },
  {
    title: "Product Designer",
    company: "Creative Solutions Studio",
    location: "New York, NY",
    duration: "2020 - 2022",
    type: "Full-time",
    description:
      "Designed end-to-end user experiences for B2B SaaS products, focusing on usability and conversion optimization.",
    achievements: [
      "Improved conversion rates by 25% through A/B testing and iteration",
      "Created comprehensive design documentation and guidelines",
      "Collaborated with engineering teams to ensure pixel-perfect implementation",
    ],
  },
  {
    title: "Junior Designer",
    company: "Digital Design Collective",
    location: "Austin, TX",
    duration: "2019 - 2020",
    type: "Full-time",
    description:
      "Supported senior designers in creating visual identities and digital experiences for various clients across industries.",
    achievements: [
      "Contributed to 15+ successful client projects",
      "Developed proficiency in design tools and methodologies",
      "Participated in client presentations and design reviews",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Professional Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            My journey through various roles and teams, building impactful digital experiences
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-1">{experience.title}</h3>
                  <p className="text-lg text-primary font-medium mb-2">{experience.company}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {experience.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {experience.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {experience.type}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-4 text-pretty">{experience.description}</p>

              <div>
                <h4 className="font-medium text-foreground mb-2">Key Achievements:</h4>
                <ul className="space-y-1">
                  {experience.achievements.map((achievement, achievementIndex) => (
                    <li key={achievementIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
