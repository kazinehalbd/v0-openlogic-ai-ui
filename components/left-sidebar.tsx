"use client"

import { Plus, MessageSquare, LayoutTemplate, Search, MoreHorizontal, Moon, Sun } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface ChatItem {
  id: string
  title: string
  time: string
  icon?: React.ReactNode
}

interface LeftSidebarProps {
  selectedChat?: string
}

export function LeftSidebar({ selectedChat = "futuristic-dashboard" }: LeftSidebarProps) {
  const todayChats: ChatItem[] = [
    { id: "futuristic-dashboard", title: "Futuristic Dashboard UI", time: "10:28 AM" },
    { id: "python-fibonacci", title: "Python Fibonacei Code", time: "10:28 AM" },
    { id: "ui-login", title: "UI Design: Login Page", time: "10:25 AM" },
    { id: "fataristic-city", title: "Image: Fataristic City", time: "10:25 AM" },
    { id: "voice-assistant", title: "Voice Assistant Test", time: "10:18 AM" },
  ]

  const yesterdayChats: ChatItem[] = [
    { id: "css-tailwind", title: "CSS to Tailwind", time: "Yesterday" },
    { id: "ai-assistant", title: "AI Assistant Features", time: "Yesterday" },
    { id: "file-analyzer", title: "File Analyzer", time: "Yesterday" },
  ]

  const getChatIcon = (id: string) => {
    const iconClass = "h-4 w-4 text-[#525252]"
    switch (id) {
      case "futuristic-dashboard":
        return <div className="h-4 w-4 rounded bg-cyan-400/20 flex items-center justify-center"><span className="text-[8px] text-cyan-400">UI</span></div>
      case "python-fibonacci":
        return <div className="h-4 w-4 rounded bg-[#1e1e1e] flex items-center justify-center"><span className="text-[8px] text-[#525252]">Py</span></div>
      case "ui-login":
        return <div className="h-4 w-4 rounded bg-[#1e1e1e] flex items-center justify-center"><span className="text-[8px] text-[#525252]">UI</span></div>
      case "fataristic-city":
        return <div className="h-4 w-4 rounded bg-[#1e1e1e] flex items-center justify-center"><span className="text-[8px] text-[#525252]">Im</span></div>
      case "voice-assistant":
        return <div className="h-4 w-4 rounded bg-[#1e1e1e] flex items-center justify-center"><span className="text-[8px] text-[#525252]">Vc</span></div>
      default:
        return <div className="h-4 w-4 rounded bg-[#1e1e1e] flex items-center justify-center"><span className="text-[8px] text-[#525252]">Ch</span></div>
    }
  }

  return (
    <div className="flex h-full w-[260px] flex-col border-r border-white/[0.08] bg-[#0d0d0f]/50">
      {/* New Chat Button */}
      <div className="p-3">
        <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm text-[#e5e5e5] transition-colors hover:bg-white/[0.06]">
          <Plus className="h-4 w-4" />
          <span>New Chat</span>
        </button>
      </div>

      {/* Menu Items */}
      <div className="px-3 py-1">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#a3a3a3] transition-colors hover:bg-white/[0.03]">
          <MessageSquare className="h-4 w-4" />
          <span>Chats</span>
        </button>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#a3a3a3] transition-colors hover:bg-white/[0.03]">
          <LayoutTemplate className="h-4 w-4" />
          <span>Templates</span>
        </button>
      </div>

      {/* Recent Chats Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-xs font-medium text-[#737373]">Recent Chats</span>
        <Search className="h-3.5 w-3.5 text-[#525252]" />
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto px-2 min-h-0">
        {/* Today */}
        <div className="mb-2 px-2 py-1">
          <span className="text-[10px] font-medium text-[#525252]">Today</span>
        </div>
        {todayChats.map((chat) => (
          <button
            key={chat.id}
            className={`mb-0.5 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
              selectedChat === chat.id
                ? "bg-cyan-400/10 text-cyan-400"
                : "text-[#a3a3a3] hover:bg-white/[0.03]"
            }`}
          >
            {getChatIcon(chat.id)}
            <span className="flex-1 truncate text-[13px]">{chat.title}</span>
            <span className="text-[10px] text-[#525252] shrink-0">{chat.time}</span>
          </button>
        ))}

        {/* Yesterday */}
        <div className="mb-2 mt-4 px-2 py-1">
          <span className="text-[10px] font-medium text-[#525252]">Yesterday</span>
        </div>
        {yesterdayChats.map((chat) => (
          <button
            key={chat.id}
            className="mb-0.5 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[#a3a3a3] transition-colors hover:bg-white/[0.03]"
          >
            {getChatIcon(chat.id)}
            <span className="flex-1 truncate text-[13px]">{chat.title}</span>
            <span className="text-[10px] text-[#525252] shrink-0">{chat.time}</span>
          </button>
        ))}
      </div>

      {/* User Card - Fixed at bottom */}
      <div className="shrink-0 border-t border-white/[0.08] p-3">
        <div className="flex items-center gap-3 rounded-lg p-2">
          <Avatar className="h-9 w-9 shrink-0">
            <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face" />
            <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-blue-500 text-xs text-white">WK</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium text-[#e5e5e5]">William Kim</p>
            <p className="truncate text-[11px] text-[#525252]">william.design@gmail.com</p>
          </div>
          <button className="text-[#525252] hover:text-[#737373] shrink-0">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>

        {/* Theme Toggle */}
        <div className="mt-2 flex items-center rounded-lg bg-white/[0.03] p-1">
          <button className="flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] text-[#525252] transition-colors hover:text-[#737373]">
            <Sun className="h-3.5 w-3.5" />
            <span>Light</span>
          </button>
          <button className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-white/[0.06] px-3 py-1.5 text-[11px] text-[#a3a3a3] transition-colors">
            <Moon className="h-3.5 w-3.5" />
            <span>Dark</span>
          </button>
        </div>
      </div>
    </div>
  )
}
