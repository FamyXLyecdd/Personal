"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Gamepad2, Tv } from "lucide-react"

export default function PersonalSpace() {
  return (
    <div className="container py-12 px-4 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center mb-12"
      >
        <h1 className="text-4xl font-bold tracking-tight mb-4">Personal Space</h1>
        <p className="text-muted-foreground text-center max-w-2xl">
          When I&apos;m not coding, I immerse myself in various worlds. Here is a glimpse into what fuels my creativity.
        </p>
      </motion.div>

      <Tabs defaultValue="hobbies" className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="hobbies">Hobbies</TabsTrigger>
            <TabsTrigger value="anime">Anime</TabsTrigger>
            <TabsTrigger value="games">Games</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="hobbies" className="space-y-4">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {[
               { title: "Photography", desc: "Capturing moments in street and landscape.", icon: "📸" },
               { title: "Reading", desc: "Sci-fi and technical literature.", icon: "📚" },
               { title: "Hiking", desc: "Exploring nature trails.", icon: "🌲" },
               { title: "Cooking", desc: "Experimenting with Asian cuisine.", icon: "🍳" },
               { title: "Music", desc: "Playing guitar and synthesizing beats.", icon: "🎸" },
             ].map((hobby, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: i * 0.1 }}
               >
                 <Card>
                   <CardHeader className="flex flex-row items-center gap-4">
                     <div className="text-4xl">{hobby.icon}</div>
                     <div>
                       <CardTitle>{hobby.title}</CardTitle>
                     </div>
                   </CardHeader>
                   <CardContent>
                     <CardDescription>{hobby.desc}</CardDescription>
                   </CardContent>
                 </Card>
               </motion.div>
             ))}
           </div>
        </TabsContent>

        <TabsContent value="anime" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               "Attack on Titan", "Fullmetal Alchemist", "Steins;Gate", "Cowboy Bebop",
               "Neon Genesis Evangelion", "Cyberpunk: Edgerunners", "Death Note", "One Punch Man"
             ].map((anime, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: i * 0.05 }}
               >
                 <Card className="h-full hover:bg-muted/50 transition-colors cursor-pointer">
                   <CardHeader>
                     <Tv className="h-8 w-8 mb-2 text-primary/80" />
                     <CardTitle className="text-lg">{anime}</CardTitle>
                   </CardHeader>
                   <CardContent>
                     <p className="text-sm text-muted-foreground">Masterpiece.</p>
                   </CardContent>
                 </Card>
               </motion.div>
             ))}
           </div>
        </TabsContent>

        <TabsContent value="games" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {[
               { title: "Elden Ring", genre: "RPG" },
               { title: "Cyberpunk 2077", genre: "Action RPG" },
               { title: "The Witcher 3", genre: "RPG" },
               { title: "Hollow Knight", genre: "Metroidvania" },
               { title: "Valorant", genre: "FPS" },
               { title: "Minecraft", genre: "Sandbox" },
             ].map((game, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: i * 0.1 }}
               >
                 <Card>
                   <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                     <CardTitle className="text-xl font-medium">
                       {game.title}
                     </CardTitle>
                     <Gamepad2 className="h-4 w-4 text-muted-foreground" />
                   </CardHeader>
                   <CardContent>
                     <div className="text-2xl font-bold mt-2">⭐⭐⭐⭐⭐</div>
                     <p className="text-xs text-muted-foreground mt-1">
                       {game.genre}
                     </p>
                   </CardContent>
                 </Card>
               </motion.div>
             ))}
           </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
