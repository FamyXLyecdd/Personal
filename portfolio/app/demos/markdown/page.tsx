
import { DemoShell } from "@/components/demo-shell"

export default function MarkdownPage() {
  return (
    <DemoShell title="Markdown Editor" description="Live markdown previewer.">
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <p className="text-muted-foreground">Functional demo coming soon.</p>
        <p className="text-xs text-muted-foreground/50 mt-2">ID: markdown</p>
      </div>
    </DemoShell>
  )
}
