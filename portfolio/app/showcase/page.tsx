"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { demos } from "@/lib/demos"

const categories = ["All", "App", "Productivity", "Utility", "Game", "UI"]

export default function Showcase() {
  const [search, setSearch] = React.useState("")
  const [activeCategory, setActiveCategory] = React.useState("All")

  const filteredDemos = demos.filter((demo) => {
    const matchesSearch = demo.title.toLowerCase().includes(search.toLowerCase()) ||
                          demo.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === "All" || demo.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="container py-12 px-4 md:px-6 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center mb-12 text-center"
      >
        <h1 className="text-4xl font-bold tracking-tight mb-4">Project Showcase</h1>
        <p className="text-muted-foreground max-w-2xl mb-8">
          Explore over 50 functional demos, ranging from full-scale applications to experimental UI components.
        </p>

        <div className="flex flex-col md:flex-row gap-4 w-full max-w-2xl">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              className="pl-8"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(cat)}
                className="whitespace-nowrap"
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDemos.map((demo, index) => (
          <motion.div
            key={demo.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            layout
          >
            <Link href={demo.path}>
              <Card className="h-full hover:shadow-md transition-all hover:border-primary/50 cursor-pointer group">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {demo.title}
                    </CardTitle>
                    {demo.featured && (
                      <Badge variant="secondary" className="text-[10px]">Featured</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">{demo.description}</CardDescription>
                  <Badge variant="outline" className="text-xs">
                    {demo.category}
                  </Badge>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      {filteredDemos.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          No projects found matching your criteria.
        </div>
      )}
    </div>
  )
}
