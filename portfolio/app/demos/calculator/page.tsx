"use client"

import { useState } from "react"
import { DemoShell } from "@/components/demo-shell"
import { Button } from "@/components/ui/button"

export default function CalculatorPage() {
  const [display, setDisplay] = useState("0")
  const [equation, setEquation] = useState("")

  const handleNumber = (num: string) => {
    setDisplay(display === "0" ? num : display + num)
  }

  const handleOperator = (op: string) => {
    setEquation(display + " " + op + " ")
    setDisplay("0")
  }

  const calculate = () => {
    try {
      const result = eval(equation + display)
      setDisplay(String(result))
      setEquation("")
    } catch {
      setDisplay("Error")
    }
  }

  const clear = () => {
    setDisplay("0")
    setEquation("")
  }

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+"
  ]

  return (
    <DemoShell title="Calculator" description="A fully functional React calculator.">
      <div className="max-w-xs mx-auto bg-card border rounded-xl shadow-lg p-4">
        <div className="bg-muted rounded-lg p-4 mb-4 text-right">
          <div className="text-xs text-muted-foreground h-4">{equation}</div>
          <div className="text-3xl font-mono font-bold truncate">{display}</div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          <Button variant="destructive" onClick={clear} className="col-span-4">AC</Button>
          {buttons.map((btn) => (
            <Button
              key={btn}
              variant={["/", "*", "-", "+", "="].includes(btn) ? "default" : "outline"}
              onClick={() => {
                if (btn === "=") calculate()
                else if (["/", "*", "-", "+"].includes(btn)) handleOperator(btn)
                else handleNumber(btn)
              }}
              className="text-lg font-bold h-12"
            >
              {btn}
            </Button>
          ))}
        </div>
      </div>
    </DemoShell>
  )
}
