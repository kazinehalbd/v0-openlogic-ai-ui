"use client"

import { MessageSquarePlus, Search, Clock, Settings, User } from "lucide-react"

interface NavRailProps {
  activeItem?: string
}

export function NavRail({ activeItem = "recent" }: NavRailProps) {
  const navItems = [
    { id: "new-chat", icon: MessageSquarePlus, label: "New Chat" },
    { id: "search", icon: Search, label: "Search Chats" },
    { id: "recent", icon: Clock, label: "Recent" },
  ]

  const bottomItems = [
    { id: "settings", icon: Settings, label: "Settings" },
    { id: "profile", icon: User, label: "Profile" },
  ]

  return (
    <div className="flex h-full w-[60px] flex-col items-center border-r border-white/[0.08] bg-[#0a0a0c] py-3">
      {/* Logo */}
      <div className="relative mb-6 flex h-10 w-10 items-center justify-center">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/30">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-cyan-400">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-cyan-400" />
      </div>

      {/* Main Navigation */}
      <div className="flex flex-1 flex-col items-center gap-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`group flex flex-col items-center gap-1 rounded-lg p-2 transition-colors ${
              activeItem === item.id
                ? "text-cyan-400"
                : "text-[#737373] hover:text-[#a3a3a3]"
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-[9px] leading-tight">{item.label.split(" ")[0]}</span>
          </button>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col items-center gap-1">
        {bottomItems.map((item) => (
          <button
            key={item.id}
            className="group flex flex-col items-center gap-1 rounded-lg p-2 text-[#737373] transition-colors hover:text-[#a3a3a3]"
          >
            <item.icon className="h-5 w-5" />
            <span className="text-[9px] leading-tight">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
