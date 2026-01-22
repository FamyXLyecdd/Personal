
import { DemoShell } from "@/components/demo-shell"

export default function Game2048Page() {
  return (
    <DemoShell title="2048 Clone" description="The classic number puzzle.">
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <p className="text-muted-foreground">Functional demo coming soon.</p>
        <p className="text-xs text-muted-foreground/50 mt-2">ID: 2048</p>
      </div>
    </DemoShell>
  )
}
