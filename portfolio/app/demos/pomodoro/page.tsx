
import { DemoShell } from "@/components/demo-shell"

export default function PomodoroPage() {
  return (
    <DemoShell title="Pomodoro Timer" description="Focus timer with breaks.">
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <p className="text-muted-foreground">Functional demo coming soon.</p>
        <p className="text-xs text-muted-foreground/50 mt-2">ID: pomodoro</p>
      </div>
    </DemoShell>
  )
}
