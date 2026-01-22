"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, Code, Cpu, Globe } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-14rem)] py-12 md:py-24 lg:py-32 bg-background overflow-hidden relative">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center space-y-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
              Available for Hire
            </div>
          </motion.div>

          <motion.h1
            className="text-3xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Building the Future <br className="hidden md:inline" />
            One Component at a Time
          </motion.h1>

          <motion.p
            className="mx-auto max-w-[700px] text-muted-foreground md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            I am Jules, a software engineer obsessed with quality, performance, and design.
            Explore my 50+ functional demos showcasing everything from complex web apps to creative UI experiments.
          </motion.p>

          <motion.div
            className="space-x-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Button asChild size="lg" className="h-12 px-8">
              <Link href="/showcase">
                Explore Demos <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-8">
              <Link href="/personal">Personal Space</Link>
            </Button>
          </motion.div>
        </div>

        {/* Feature Highlights */}
        <motion.div
            className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3 lg:gap-12 mt-24"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
        >
          <div className="flex flex-col items-center space-y-2 border rounded-xl p-6 hover:bg-muted/50 transition-colors">
            <Globe className="h-10 w-10 mb-2 text-primary" />
            <h3 className="text-xl font-bold">50+ Web Apps</h3>
            <p className="text-sm text-muted-foreground text-center">
              A massive collection of fully functional applications, tools, and UI experiments.
            </p>
          </div>
          <div className="flex flex-col items-center space-y-2 border rounded-xl p-6 hover:bg-muted/50 transition-colors">
            <Cpu className="h-10 w-10 mb-2 text-primary" />
            <h3 className="text-xl font-bold">Modern Tech Stack</h3>
            <p className="text-sm text-muted-foreground text-center">
              Built with Next.js 15, React 19, Tailwind CSS v4, and Framer Motion.
            </p>
          </div>
          <div className="flex flex-col items-center space-y-2 border rounded-xl p-6 hover:bg-muted/50 transition-colors">
            <Code className="h-10 w-10 mb-2 text-primary" />
            <h3 className="text-xl font-bold">Clean Code</h3>
            <p className="text-sm text-muted-foreground text-center">
              Production-grade code architecture, reusable components, and best practices.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl mix-blend-multiply filter animate-blob" />
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/40 rounded-full blur-3xl mix-blend-multiply filter animate-blob animation-delay-2000" />
      </div>
    </div>
  )
}
