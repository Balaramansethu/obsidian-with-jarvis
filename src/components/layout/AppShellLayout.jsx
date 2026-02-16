"use client"

import * as React from "react"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { TopNavbar } from "./TopNavbar"
import { LeftSidebar } from "./LeftSidebar"
import { RightSidebar } from "./RightSidebar"
import { EditorPanel } from "./EditorPanel"
import { useIsMobile } from "@/hooks/use-mobile"

export function AppShellLayout() {
  const isMobile = useIsMobile()

  // If we are strictly on mobile and want a distinct layout, we could return a different structure.
  // For now, we use the ResizablePanelGroup which works best on desktop, and try to adapt.
  // A true responsive implementation might switch to Drawer/Sheet for sidebars on mobile.
  // Given the constraints, we focus on the desktop Obsidian-like experience.

  const leftPanelRef = React.useRef(null)
  const rightPanelRef = React.useRef(null)

  const toggleLeft = () => {
    const panel = leftPanelRef.current
    if (panel) {
      if (panel.isCollapsed()) {
        panel.expand()
      } else {
        panel.collapse()
      }
    }
  }

  const toggleRight = () => {
    const panel = rightPanelRef.current
    if (panel) {
      if (panel.isCollapsed()) {
        panel.expand()
      } else {
        panel.collapse()
      }
    }
  }

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background text-foreground">
      <TopNavbar onToggleLeft={toggleLeft} onToggleRight={toggleRight} />
      
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup
          direction="horizontal"
          className="h-full items-stretch"
        >
          {/* Left Sidebar - Hidden on mobile */}
          <ResizablePanel
            ref={leftPanelRef}
            defaultSize={20}
            minSize={15}
            maxSize={30}
            collapsible={true}
            collapsedSize={0}
            className={`${isMobile ? "hidden" : "flex"} border-r border-border/40`}
          >
            <LeftSidebar />
          </ResizablePanel>

          <ResizableHandle withHandle className="hidden md:flex bg-border/40" />

          {/* Center Panel (Editor) */}
          <ResizablePanel defaultSize={60} minSize={30}>
            <EditorPanel />
          </ResizablePanel>

          <ResizableHandle withHandle className="hidden lg:flex bg-border/40" />

          {/* Right Sidebar - Hidden on smaller screens */}
          <ResizablePanel
            ref={rightPanelRef}
            defaultSize={20}
            minSize={15}
            maxSize={30}
            collapsible={true}
            collapsedSize={0}
            className="hidden lg:flex border-l border-border/40"
          >
            <RightSidebar />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
      
      {/* Mobile-only navigation bar could go here if needed */}
    </div>
  )
}
