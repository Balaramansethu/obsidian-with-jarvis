import { ChevronRight, FileCode, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EditorPanel() {
  return (
    <div className="flex h-full flex-col bg-background relative w-full">
       <div className="flex items-center justify-between px-8 py-3 opacity-60 hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
             <span>My Vault</span>
             <ChevronRight className="h-3 w-3" />
             <span>Projects</span>
             <ChevronRight className="h-3 w-3" />
             <span className="text-foreground font-medium">Dashboard UI</span>
          </div>
          <Button variant="ghost" size="icon" className="h-6 w-6">
             <MoreHorizontal className="h-4 w-4" />
          </Button>
       </div>
       
       <div className="flex-1 overflow-y-auto px-8 md:px-12 lg:px-16 py-4 scroll-smooth">
          <div className="max-w-3xl mx-auto space-y-6">
              <h1 className="text-4xl font-bold tracking-tight text-foreground/90">Dashboard UI Implementation</h1>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground pb-4 border-b border-border/40">
                 <span className="bg-primary/10 text-primary px-2 py-0.5 rounded textxs font-medium">#active</span>
                 <span>Last edited today at 10:45 AM</span>
              </div>

              <div className="prose prose-zinc dark:prose-invert max-w-none leading-relaxed">
                 <p>
                    This document outlines the structural changes required to transform the current dashboard into an Obsidian-like workspace.
                    The goal is to achieve a high-performance, modular UI shell that supports the following key features:
                 </p>
                 
                 <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Resizable Panes</strong>: Using <code>react-resizable-panels</code> for flexible layout management.</li>
                    <li><strong>Collapsible Sidebars</strong>: Both left (file explorer) and right (properties) panels can be toggled.</li>
                    <li><strong>Dark Mode Optimization</strong>: Ensuring contrast ratios meet accessibility standards while maintaining the &quot;obsidian&quot; aesthetic.</li>
                 </ul>

                 <h2 className="text-2xl font-semibold mt-8 mb-4">Architecture Overview</h2>
                 <p>
                    The layout is composed of three primary sections wrapped in a <code>ResizablePanelGroup</code>.
                    This allows for pixel-perfect resizing handles that mimic native desktop applications.
                 </p>

                 <pre className="bg-muted/50 p-4 rounded-md overflow-x-auto my-6 border border-border/50">
                    <code className="text-sm font-mono text-foreground/80">
{`// Layout Structure
<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize={20}>
    <LeftSidebar />
  </ResizablePanel>
  
  <ResizableHandle />
  
  <ResizablePanel defaultSize={60}>
    <EditorPanel />
  </ResizablePanel>
  
  <ResizableHandle />
  
  <ResizablePanel defaultSize={20}>
    <RightSidebar />
  </ResizablePanel>
</ResizablePanelGroup>`}
                    </code>
                 </pre>

                 <h3 className="text-xl font-medium mt-6 mb-3">Next Steps</h3>
                 <p>
                    Once the shell is in place, we will proceed with integrating the actual file system API and connecting the AI assistant backend.
                 </p>
              </div>

              <div className="h-32"></div> {/* Spacer for bottom scroll */}
          </div>
       </div>

       <div className="border-t bg-background/95 backdrop-blur px-4 py-1 flex items-center justify-between text-[10px] text-muted-foreground select-none">
          <div className="flex gap-4">
             <span>Markdown Mode</span>
             <span>Ln 42, Col 18</span>
          </div>
          <div className="flex gap-4">
             <span>1,240 words</span>
             <span>5 mins read</span>
          </div>
       </div>
    </div>
  )
}
