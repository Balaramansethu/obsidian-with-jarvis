import { File, Folder, ChevronRight, ChevronDown, Search, PlusCircle, FolderPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// Mock file structure
const files = [
  { name: "My Vault", type: "folder", items: [
      { name: "Daily Notes", type: "folder", items: [
          { name: "2024-05-20", type: "file" },
          { name: "2024-05-21", type: "file" },
      ] },
      { name: "Projects", type: "folder", items: [
          { name: "Dashboard UI", type: "file" },
          { name: "API Integration", type: "file" },
      ] },
      { name: "Resources", type: "folder", items: [] },
  ]},
  { name: "welcome.md", type: "file" },
  { name: "config.json", type: "file" },
]

function FileTree({ data, level = 0 }) {
  return (
    <div className="flex flex-col gap-1">
      {data.map((item, index) => (
        <div key={index} style={{ paddingLeft: level * 12 + 4 }}>
          {item.type === 'folder' ? (
            <div className="group">
              <div className="flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1 hover:bg-muted/50 text-sm text-foreground/80 hover:text-foreground">
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:text-foreground" />
                <Folder className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="truncate">{item.name}</span>
              </div>
              {item.items && item.items.length > 0 && (
                <div className="border-l border-border/50 ml-3.5">
                  <FileTree data={item.items} level={level + 1} />
                </div>
              )}
            </div>
          ) : (
            <div className="flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1 hover:bg-muted/50 text-sm text-foreground/80 hover:text-foreground">
               <File className="h-3.5 w-3.5 text-muted-foreground hidden" /> 
               {/* Hidden icon for alignment, or use spacing */}
               <span className="truncate pl-5">{item.name}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export function LeftSidebar() {
  return (
    <div className="flex h-full flex-col bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="px-3 py-2 border-b">
         <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">Explorer</span>
            <div className="flex gap-1">
               <Button variant="ghost" size="icon" className="h-6 w-6">
                  <PlusCircle className="h-3.5 w-3.5" />
               </Button>
               <Button variant="ghost" size="icon" className="h-6 w-6">
                  <FolderPlus className="h-3.5 w-3.5" />
               </Button>
            </div>
         </div>
         {/* Using simple input for search */}
         <div className="relative">
           <Search className="absolute left-2 top-1.5 h-3.5 w-3.5 text-muted-foreground" />
           <Input 
             placeholder="Search files..." 
             className="h-7 pl-8 text-xs bg-muted/40 border-none focus-visible:ring-1" 
           />
         </div>
      </div>
      
      <div className="flex-1 overflow-auto py-2 pr-1">
         <FileTree data={files} />
      </div>
    </div>
  )
}
