import { Command, LayoutGrid, Search, Settings, PanelLeft, PanelRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export function TopNavbar({ onToggleLeft, onToggleRight }) {
  return (
    <header className="flex h-12 items-center border-b bg-background px-4 justify-between shrink-0">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onToggleLeft} className="h-8 w-8 text-muted-foreground">
          <PanelLeft className="h-5 w-5" />
        </Button>
        <Separator orientation="vertical" className="h-5 mx-1" />
        <span className="font-semibold text-sm">Dashboard / Overview</span>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex h-8 w-64 items-center rounded-md border border-input bg-muted/50 px-3 text-xs text-muted-foreground">
          <Search className="mr-2 h-3.5 w-3.5" />
          <span>Type a command or search...</span>
          <kbd className="pointer-events-none ml-auto inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
            <span className="text-xs">⌘</span>K
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" onClick={onToggleRight} className="h-8 w-8 text-muted-foreground">
          <PanelRight className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </header>
  )
}
