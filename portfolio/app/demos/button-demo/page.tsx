"use client"

import { DemoShell } from "@/components/demo-shell"
import { Button } from "@/components/ui/button"
import { Mail, Loader2, Trash } from "lucide-react"

export default function ButtonDemoPage() {
  return (
    <DemoShell title="Button Variants" description="A comprehensive guide to button styles.">
      <div className="space-y-8">

        <div className="space-y-4">
          <h3 className="text-lg font-medium">Variants</h3>
          <div className="flex flex-wrap gap-4">
            <Button variant="default">Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium">Sizes</h3>
          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon"><Mail className="h-4 w-4" /></Button>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium">With Icons</h3>
          <div className="flex flex-wrap gap-4">
            <Button>
              <Mail className="mr-2 h-4 w-4" /> Login with Email
            </Button>
            <Button disabled>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
            </Button>
            <Button variant="destructive" size="icon">
              <Trash className="h-4 w-4" />
            </Button>
          </div>
        </div>

      </div>
    </DemoShell>
  )
}
