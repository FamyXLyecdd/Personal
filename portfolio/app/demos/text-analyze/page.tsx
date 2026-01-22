
import { DemoShell } from "@/components/demo-shell"

export default function TextAnalyzePage() {
  return (
    <DemoShell title="Text Analyzer" description="Word and character count.">
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <p className="text-muted-foreground">Functional demo coming soon.</p>
        <p className="text-xs text-muted-foreground/50 mt-2">ID: text-analyze</p>
      </div>
    </DemoShell>
  )
}
