
import { DemoShell } from "@/components/demo-shell"

export default function DashboardPage() {
  return (
    <DemoShell title="Analytics Dashboard" description="Data visualization with charts and stats.">
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <p className="text-muted-foreground">Functional demo coming soon.</p>
        <p className="text-xs text-muted-foreground/50 mt-2">ID: dashboard</p>
      </div>
    </DemoShell>
  )
}
