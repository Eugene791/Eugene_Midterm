import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Download, Github, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
        
        {/* Profile Image */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-primary/30 shadow-xl">
              <Image
                src="/images/projects/Profile.png"
                alt="Eugene Ocaba"
                width={160}
                height={160}
                className="w-full h-full object-cover"
                priority
              />
            </div>

            {/* Glow Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-pulse"></div>
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-4 max-w-2xl mx-auto">
          
          <p className="text-sm text-primary font-medium tracking-wide">
            Hello, I&apos;m
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Eugene{" "}
            <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              Ocaba
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-muted-foreground">
            I build clean and modern web experiences
          </p>

          <p className="text-muted-foreground leading-relaxed">
            A web developer based in Cebu, focused on creating responsive,
            user-friendly, and visually appealing websites that bring ideas to life.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Button asChild size="lg" className="rounded-full px-6">
            <Link href="#contact">Contact Me</Link>
          </Button>

          <Button
            variant="outline"
            size="lg"
            asChild
            className="rounded-full px-6"
          >
            <Link href="#projects">See My Work</Link>
          </Button>
        </div>

        {/* Contact Info */}
        <div className="mt-6 text-sm text-muted-foreground flex flex-col sm:flex-row justify-center items-center gap-2">
          <span>📧 eugeneocaba47@gmail.com</span>
          <span className="hidden sm:inline">•</span>
          <span>📱 09667962553</span>
        </div>

        {/* Socials */}
        <div className="flex justify-center gap-4 mt-6">
          <Link
            href="https://github.com"
            target="_blank"
            className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition"
          >
            <Github className="h-5 w-5" />
          </Link>

          <Link
            href="https://linkedin.com"
            target="_blank"
            className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition"
          >
            <Linkedin className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
