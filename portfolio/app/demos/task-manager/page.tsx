"use client"

import { useState } from "react"
import { DemoShell } from "@/components/demo-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Check, Trash2, Plus } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export default function TaskManagerPage() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: "Build 50 demos", completed: false },
    { id: 2, text: "Learn Framer Motion", completed: true },
  ])
  const [inputValue, setInputValue] = useState("")

  const addTask = () => {
    if (!inputValue.trim()) return
    setTasks([...tasks, { id: Date.now(), text: inputValue, completed: false }])
    setInputValue("")
  }

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  return (
    <DemoShell title="Task Manager" description="Simple task management with animations.">
      <div className="max-w-md mx-auto">
        <div className="flex gap-2 mb-6">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a new task..."
          />
          <Button onClick={addTask}><Plus className="h-4 w-4" /></Button>
        </div>

        <div className="space-y-2">
          <AnimatePresence>
            {tasks.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                <Card className="p-4 flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`h-6 w-6 rounded-full border flex items-center justify-center transition-colors ${task.completed ? "bg-green-500 border-green-500 text-white" : "border-muted-foreground"}`}
                    >
                      {task.completed && <Check className="h-4 w-4" />}
                    </button>
                    <span className={`text-sm ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                      {task.text}
                    </span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => deleteTask(task.id)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
          {tasks.length === 0 && (
            <p className="text-center text-muted-foreground py-8">No tasks left!</p>
          )}
        </div>
      </div>
    </DemoShell>
  )
}
