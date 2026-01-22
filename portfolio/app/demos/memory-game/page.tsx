
import { DemoShell } from "@/components/demo-shell"

export default function MemoryGamePage() {
  return (
    <DemoShell title="Memory Game" description="Card flipping memory game.">
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <p className="text-muted-foreground">Functional demo coming soon.</p>
        <p className="text-xs text-muted-foreground/50 mt-2">ID: memory-game</p>
      </div>
    </DemoShell>
  )
}
