
import { DemoShell } from "@/components/demo-shell"

export default function QuoteGenPage() {
  return (
    <DemoShell title="Quote Generator" description="Random inspirational quotes.">
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <p className="text-muted-foreground">Functional demo coming soon.</p>
        <p className="text-xs text-muted-foreground/50 mt-2">ID: quote-gen</p>
      </div>
    </DemoShell>
  )
}
