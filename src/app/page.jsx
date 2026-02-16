import { AppSidebar } from "@/components/layout/AppSidebar"
import { ChartAreaInteractive } from "@/features/dashboard/components/ChartAreaInteractive"
import { DataTable } from "@/features/dashboard/components/DataTable"
import { SectionCards } from "@/features/dashboard/components/SectionCards"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import data from "./dashboard/data.json"

export default function Home() {
  return (
    <SidebarProvider>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <SectionCards />
              <div className="px-4 lg:px-6">
                <ChartAreaInteractive />
              </div>
              <DataTable data={data} />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
