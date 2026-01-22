
import { DemoShell } from "@/components/demo-shell"

export default function ExpenseTrackerPage() {
  return (
    <DemoShell title="Expense Tracker" description="Track your daily spending.">
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <p className="text-muted-foreground">Functional demo coming soon.</p>
        <p className="text-xs text-muted-foreground/50 mt-2">ID: expense-tracker</p>
      </div>
    </DemoShell>
  )
}
