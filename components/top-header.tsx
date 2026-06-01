"use client"

import { Search, Grid3X3, LayoutGrid, PanelRight, AppWindow, Bell, Settings, Minus, Square, X } from "lucide-react"

export function TopHeader() {
  return (
    <header className="flex h-[54px] items-center justify-between border-b border-white/[0.08] bg-[#0d0d0f] px-4">
      {/* Left - Logo */}
      <div className="flex items-center gap-2 w-[260px]">
        <h1 className="text-[15px] font-semibold text-[#e5e5e5]">OpenLogic AI</h1>
      </div>

      {/* Center - Search */}
      <div className="flex flex-1 justify-center px-8">
        <div className="relative w-full max-w-[480px]">
          <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2">
            <Search className="h-4 w-4 text-[#525252]" />
            <input
              type="text"
              placeholder="Type a command or search..."
              className="flex-1 bg-transparent text-sm text-[#a3a3a3] placeholder:text-[#525252] focus:outline-none"
            />
            <div className="flex items-center gap-1 rounded border border-white/[0.1] bg-white/[0.03] px-1.5 py-0.5">
              <span className="text-[10px] text-[#525252]">Ctrl K</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right - Icons */}
      <div className="flex items-center gap-1">
        <button className="rounded-lg p-2 text-[#525252] transition-colors hover:bg-white/[0.03] hover:text-[#737373]">
          <Grid3X3 className="h-4 w-4" />
        </button>
        <button className="rounded-lg p-2 text-[#525252] transition-colors hover:bg-white/[0.03] hover:text-[#737373]">
          <LayoutGrid className="h-4 w-4" />
        </button>
        <button className="rounded-lg p-2 text-[#525252] transition-colors hover:bg-white/[0.03] hover:text-[#737373]">
          <PanelRight className="h-4 w-4" />
        </button>
        <button className="rounded-lg p-2 text-[#525252] transition-colors hover:bg-white/[0.03] hover:text-[#737373]">
          <AppWindow className="h-4 w-4" />
        </button>
        <div className="mx-2 h-4 w-px bg-white/[0.08]" />
        <button className="rounded-lg p-2 text-[#525252] transition-colors hover:bg-white/[0.03] hover:text-[#737373]">
          <Bell className="h-4 w-4" />
        </button>
        <button className="rounded-lg p-2 text-[#525252] transition-colors hover:bg-white/[0.03] hover:text-[#737373]">
          <Settings className="h-4 w-4" />
        </button>
        <div className="mx-2 h-4 w-px bg-white/[0.08]" />
        {/* Window Controls */}
        <button className="rounded-lg p-2 text-[#525252] transition-colors hover:bg-white/[0.03] hover:text-[#737373]">
          <Minus className="h-4 w-4" />
        </button>
        <button className="rounded-lg p-2 text-[#525252] transition-colors hover:bg-white/[0.03] hover:text-[#737373]">
          <Square className="h-3.5 w-3.5" />
        </button>
        <button className="rounded-lg p-2 text-[#525252] transition-colors hover:bg-white/[0.03] hover:text-red-400">
          <X className="h-4 w-4" />
        </button>
      </div>
    </header>
  )
}
