
import { DemoShell } from "@/components/demo-shell"

export default function TicTacToePage() {
  return (
    <DemoShell title="Tic Tac Toe" description="Classic X and O game.">
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <p className="text-muted-foreground">Functional demo coming soon.</p>
        <p className="text-xs text-muted-foreground/50 mt-2">ID: tic-tac-toe</p>
      </div>
    </DemoShell>
  )
}
