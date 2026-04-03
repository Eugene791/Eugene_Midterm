import { Card, CardContent } from "@/components/ui/card"
import { Code2, GraduationCap, Briefcase, Heart } from "lucide-react"
import Image from "next/image"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable and scalable code",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description: "Always improving and learning new technologies",
  },
  {
    icon: Briefcase,
    title: "Professional",
    description: "Dedicated to delivering quality work",
  },
  {
    icon: Heart,
    title: "Passionate",
    description: "Love what I do and do what I love",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 bg-gradient-to-b from-secondary/20 to-background overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 lg:px-8 max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2 tracking-wide uppercase text-sm">Get To Know</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">About Me</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Profile Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="w-64 h-80 md:w-80 md:h-96 lg:w-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/20 transform hover:scale-105 transition-transform duration-300">
              <Image
                src="/images/projects/Profile.png"
                alt="Eugene Ocaba"
                width={400}
                height={500}
                className="w-full h-full object-cover object-top"
                priority
              />
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="space-y-10">
            {/* Introduction */}
            <div className="space-y-5 text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-semibold text-foreground">
                Hi, I&apos;m <span className="text-primary">Eugene Ocaba</span>
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                I’m a web developer from Pilipog, Cordova, Cebu who enjoys turning ideas into
                real, interactive experiences on the web. I focus on creating interfaces that
                are not just functional, but also simple and enjoyable to use.
              </p>
            </div>

            {/* Highlight Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {highlights.map((item) => (
                <Card
                  key={item.title}
                  className="bg-gradient-to-tr from-card/70 to-card/50 backdrop-blur-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 rounded-2xl"
                >
                  <CardContent className="p-6 text-center space-y-3">
                    <item.icon className="h-8 w-8 mx-auto text-primary" />
                    <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Description */}
            <div className="space-y-5 text-center lg:text-left">
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                What started as simple curiosity—figuring out how websites are built—slowly
                became something I genuinely enjoy doing every day. I like solving problems,
                improving designs, and bringing concepts to life through code.
              </p>

              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                I’m always learning, experimenting, and pushing myself to get better. Whether
                it’s exploring new tools or refining my workflow, I believe growth comes from
                consistency and curiosity.
              </p>

              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                When I’m not in front of a screen, I keep things simple—spending time with the
                people around me and enjoying the moment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
