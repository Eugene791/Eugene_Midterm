import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const blogPosts = [
  {
    id: 1,
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 16",
    excerpt: "Learn the fundamentals of Next.js and how to build modern web applications with the latest features.",
    image: "/images/blog/nextjs.jpg",
    category: "Tutorial",
    date: "2026-03-15",
    readTime: "5 min read",
    author: "Jaymar Yecyec"
  },
  {
    id: 2,
    slug: "mastering-tailwind-css",
    title: "Mastering Tailwind CSS",
    excerpt: "Discover advanced Tailwind CSS techniques and patterns for building beautiful user interfaces.",
    image: "/images/blog/tailwind.jpg",
    category: "CSS",
    date: "2026-03-10",
    readTime: "8 min read",
    author: "Jaymar Yecyec"
  },
  {
    id: 3,
    slug: "react-hooks-deep-dive",
    title: "React Hooks Deep Dive",
    excerpt: "A comprehensive guide to React hooks and how to use them effectively in your applications.",
    image: "/images/blog/react-hooks.jpg",
    category: "React",
    date: "2026-03-05",
    readTime: "10 min read",
    author: "Jaymar Yecyec"
  }
]

export function BlogSection() {
  return (
    <section id="blog" className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-2">My Thoughts</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Latest Blog Posts</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden bg-card hover:shadow-lg transition-shadow group">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-3 left-3">
                  {post.category}
                </Badge>
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric"
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>
                <Link 
                  href={`/blog/${post.slug}`}
                  className="text-lg font-semibold text-foreground hover:text-primary transition-colors line-clamp-2"
                >
                  {post.title}
                </Link>
              </CardHeader>
              <CardContent className="pb-2">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {post.excerpt}
                </p>
              </CardContent>
              <CardFooter>
                <Link 
                  href={`/blog/${post.slug}`}
                  className="text-sm text-primary hover:underline inline-flex items-center"
                >
                  Read More
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="outline">
            <Link href="/blog">
              View All Posts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
