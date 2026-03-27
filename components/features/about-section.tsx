import { Code2, GraduationCap, Briefcase, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable and scalable code"
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description: "Always improving and learning new technologies"
  },
  {
    icon: Briefcase,
    title: "Professional",
    description: "Dedicated to delivering quality work"
  },
  {
    icon: Heart,
    title: "Passionate",
    description: "Love what I do and do what I love"
  }
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-2">Get To Know</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">About Me</h2>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <div className="text-center space-y-4">
            <h3 className="text-2xl md:text-3xl font-semibold text-foreground">
              Hi, I&apos;m <span className="text-primary">Jaymar Yecyec</span>
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty max-w-2xl mx-auto">
              A passionate web developer based in San Miguel, Cordova, Cebu, Philippines. 
              I specialize in building modern web applications using the latest technologies 
              and frameworks.
            </p>
          </div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {highlights.map((item) => (
              <Card key={item.title} className="bg-card/50 hover:bg-card transition-colors">
                <CardContent className="p-4 text-center">
                  <item.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Description */}
          <div className="space-y-4 text-center">
            <p className="text-muted-foreground leading-relaxed text-pretty max-w-2xl mx-auto">
              My journey in web development started with a curiosity for how websites work, 
              and it has evolved into a passion for creating beautiful, functional, and 
              user-friendly digital experiences. I believe in writing clean, efficient code 
              and continuously improving my skills.
            </p>
            <p className="text-muted-foreground leading-relaxed text-pretty max-w-2xl mx-auto">
              When I&apos;m not coding, you can find me exploring new technologies, 
              contributing to open-source projects, or enjoying time with family and friends.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
