"use client"

import { useState } from "react"
import { DemoShell } from "@/components/demo-shell"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export default function ColorPickerPage() {
  const [color, setColor] = useState("#000000")

  // Function to convert hex to rgb
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ?
      `rgb(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)})`
      : null;
  }

  return (
    <DemoShell title="Color Picker" description="Select and copy color codes.">
       <div className="grid md:grid-cols-2 gap-8 items-center max-w-2xl mx-auto">
          <Card className="p-8 flex items-center justify-center aspect-square shadow-xl" style={{ backgroundColor: color }}>
             <span className="text-white mix-blend-difference font-mono text-xl">{color}</span>
          </Card>

          <div className="space-y-6">
             <div className="space-y-2">
                <Label>Select Color</Label>
                <div className="flex gap-2">
                   <Input
                      type="color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="h-12 w-20 p-1 cursor-pointer"
                   />
                   <Input
                      type="text"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="uppercase font-mono"
                   />
                </div>
             </div>

             <div className="space-y-2">
                <Label>RGB Value</Label>
                <div className="p-3 bg-muted rounded-md font-mono text-sm">
                   {hexToRgb(color) || "Invalid Hex"}
                </div>
             </div>
          </div>
       </div>
    </DemoShell>
  )
}
// Simple Label component since I forgot to create it earlier
function Label({ children }: { children: React.ReactNode }) {
    return <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{children}</label>
}
