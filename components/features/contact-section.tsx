"use client"

import * as React from "react"
import { Mail, MapPin, Phone, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactSection() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  })
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    await new Promise(resolve => setTimeout(resolve, 1000))

    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: "", email: "", subject: "", message: "" })

    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          
          {/* LEFT SIDE (Info Panel) */}
          <div className="bg-primary text-primary-foreground rounded-2xl p-10 space-y-6 relative overflow-hidden">
            
            <h2 className="text-3xl font-bold leading-tight">
              Let’s build something great together.
            </h2>

            <p className="text-sm opacity-90 max-w-md">
              Whether you have a project idea, a question, or just want to connect,
              feel free to reach out. I’m always open to new opportunities.
            </p>

            <div className="space-y-4 pt-4">
              <div>
                <p className="text-xs uppercase opacity-70">Email</p>
                <p className="font-medium">eugeneocaba47@gmail.com</p>
              </div>

              <div>
                <p className="text-xs uppercase opacity-70">Phone</p>
                <p className="font-medium">09667962553</p>
              </div>

              <div>
                <p className="text-xs uppercase opacity-70">Location</p>
                <p className="font-medium">Pilipog, Cordova, Cebu</p>
              </div>
            </div>

            {/* Decorative Glow */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          </div>

          {/* RIGHT SIDE (Floating Form) */}
          <div className="bg-card border border-border rounded-2xl shadow-xl p-8">
            
            <h3 className="text-xl font-semibold mb-6 text-foreground">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                />
              </div>

              <Input
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
              />

              <Textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows={5}
                required
              />

              <Button
                type="submit"
                className="w-full rounded-lg"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Sending..."
                  : submitted
                  ? "Message Sent!"
                  : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
