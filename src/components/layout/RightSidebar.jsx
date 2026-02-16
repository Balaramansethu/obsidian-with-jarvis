import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Bot, FileText, List, SlidersHorizontal } from "lucide-react"

export function RightSidebar() {
  return (
    <div className="flex h-full flex-col bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
       <Tabs defaultValue="properties" className="flex flex-col h-full w-full">
          <div className="px-2 py-2 border-b">
             <TabsList className="grid w-full grid-cols-3 h-8 bg-muted/50 p-0.5">
               <TabsTrigger value="properties" className="text-[10px] data-[state=active]:bg-background transition-all">
                  <SlidersHorizontal className="w-3 h-3 mr-1" /> Prop
               </TabsTrigger>
               <TabsTrigger value="ai" className="text-[10px] data-[state=active]:bg-background transition-all">
                  <Bot className="w-3 h-3 mr-1" /> AI
               </TabsTrigger>
               <TabsTrigger value="backlinks" className="text-[10px] data-[state=active]:bg-background transition-all">
                  <List className="w-3 h-3 mr-1" /> Links
               </TabsTrigger>
             </TabsList>
          </div>
          
          <div className="flex-1 overflow-auto p-0">
             <TabsContent value="properties" className="m-0 h-full p-4 space-y-6 animate-in fade-in-50">
                <div className="space-y-3">
                   <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Note Properties</h4>
                   <div className="grid grid-cols-[80px_1fr] gap-2 text-xs items-center">
                      <span className="text-muted-foreground">Created</span>
                      <span className="font-mono text-foreground/80">2024-05-21 10:30</span>
                      
                      <span className="text-muted-foreground">Updated</span>
                      <span className="font-mono text-foreground/80">Just now</span>
                      
                      <span className="text-muted-foreground">Size</span>
                      <span className="font-mono text-foreground/80">1.2 KB</span>
                   </div>
                </div>

                <Separator />

                <div className="space-y-3">
                   <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tags</h4>
                   <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary" className="text-[10px] h-5 font-normal px-1.5 hover:bg-primary/20 hover:text-primary cursor-pointer transition-colors">#dashboard</Badge>
                      <Badge variant="secondary" className="text-[10px] h-5 font-normal px-1.5 hover:bg-primary/20 hover:text-primary cursor-pointer transition-colors">#ui-design</Badge>
                      <Badge variant="secondary" className="text-[10px] h-5 font-normal px-1.5 hover:bg-primary/20 hover:text-primary cursor-pointer transition-colors">#obsidian</Badge>
                   </div>
                </div>
             </TabsContent>

             <TabsContent value="ai" className="m-0 h-full p-4 animate-in fade-in-50">
                <div className="flex flex-col h-full">
                   <div className="flex-1 space-y-4">
                      <div className="flex items-start gap-3">
                         <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <Bot className="h-3.5 w-3.5 text-primary" />
                         </div>
                         <div className="bg-muted/30 p-3 rounded-lg text-xs leading-relaxed">
                            I see you&apos;re working on the dashboard layout. Would you like me to generate a summary of the current component structure?
                         </div>
                      </div>
                   </div>
                   <div className="mt-4 pt-2 border-t">
                      <div className="relative">
                         <input 
                           className="w-full bg-muted/20 border rounded-md px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary/50"
                           placeholder="Ask AI assistant..."
                         />
                      </div>
                   </div>
                </div>
             </TabsContent>

             <TabsContent value="backlinks" className="m-0 h-full p-0 animate-in fade-in-50">
                <div className="p-4 space-y-4">
                   <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Linked Mentions</h4>
                   <div className="space-y-2">
                       <div className="p-2 rounded-md hover:bg-muted/50 cursor-pointer transition-colors group">
                          <div className="flex items-center gap-1.5 text-xs font-medium text-foreground mb-1 group-hover:text-primary">
                             <FileText className="h-3 w-3" />
                             <span>Project Specs.md</span>
                          </div>
                          <p className="text-[10px] text-muted-foreground line-clamp-2 pl-4 border-l-2 border-muted group-hover:border-primary/50">
                             ...referencing the new [[Dashboard UI]] component structure...
                          </p>
                       </div>
                   </div>
                </div>
             </TabsContent>
          </div>
       </Tabs>
    </div>
  )
}
