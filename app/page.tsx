import { NavRail } from "@/components/nav-rail"
import { LeftSidebar } from "@/components/left-sidebar"
import { TopHeader } from "@/components/top-header"
import { CenterWorkspace } from "@/components/center-workspace"
import { RightPanel } from "@/components/right-panel"

export default function Home() {
  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-[#0d0d0f]">
      {/* Top Header */}
      <TopHeader />
      
      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Navigation Rail */}
        <NavRail />
        
        {/* Left Sidebar */}
        <LeftSidebar />
        
        {/* Center Workspace */}
        <CenterWorkspace />
        
        {/* Right Panel */}
        <RightPanel />
      </div>
    </div>
  )
}
