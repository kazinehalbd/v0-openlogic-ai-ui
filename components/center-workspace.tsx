"use client"

import { MessageSquare, Image, Video, Code2, Mic, Layout, FileText, Plus, Paperclip, Smile, ChevronDown } from "lucide-react"

export function CenterWorkspace() {
  const shortcuts = [
    { id: "chat", label: "Chat", icon: MessageSquare, active: true },
    { id: "image", label: "Image", icon: Image },
    { id: "video", label: "Video", icon: Video },
    { id: "code", label: "Code", icon: Code2 },
    { id: "voice", label: "Voice", icon: Mic },
    { id: "ui-design", label: "UI Design", icon: Layout },
    { id: "file", label: "File", icon: FileText },
  ]

  return (
    <div className="flex flex-1 flex-col bg-background">
      {/* Top Section with Shortcut Card */}
      <div className="flex flex-1 flex-col items-center justify-start pt-4">
        {/* Toggle Icon */}
        <div className="mb-4">
          <button className="rounded-lg border border-border bg-card p-2 text-foreground-subtle hover:text-foreground-muted">
            <PanelToggle />
          </button>
        </div>

        {/* Shortcut Card */}
        <div className="rounded-xl border border-border bg-card px-6 py-5 backdrop-blur-sm">
          <p className="mb-4 text-center text-sm text-foreground-secondary">
            Ask me anything or use the shortcuts below
          </p>
          <div className="flex items-center gap-2">
            {shortcuts.map((shortcut) => (
              <button
                key={shortcut.id}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                  shortcut.active
                    ? "bg-primary-muted text-primary border border-primary-border"
                    : "border border-border bg-card text-foreground-secondary hover:bg-hover"
                }`}
              >
                <shortcut.icon className="h-4 w-4" />
                <span>{shortcut.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Composer */}
      <div className="p-4">
        <div className="rounded-xl border border-border bg-card p-4 backdrop-blur-sm">
          {/* Input Area */}
          <div className="mb-3">
            <input
              type="text"
              placeholder="Type a message or command..."
              className="w-full bg-transparent text-sm text-foreground-secondary placeholder:text-foreground-subtle focus:outline-none"
            />
          </div>

          {/* Tools Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button className="rounded-lg p-2 text-foreground-subtle transition-colors hover:bg-hover hover:text-foreground-muted">
                <Plus className="h-4 w-4" />
              </button>
              <button className="rounded-lg p-2 text-foreground-subtle transition-colors hover:bg-hover hover:text-foreground-muted">
                <Paperclip className="h-4 w-4" />
              </button>
              <button className="rounded-lg p-2 text-foreground-subtle transition-colors hover:bg-hover hover:text-foreground-muted">
                <Smile className="h-4 w-4" />
              </button>
              <button className="rounded-lg p-2 text-foreground-subtle transition-colors hover:bg-hover hover:text-foreground-muted">
                <span className="text-sm">/</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-foreground-secondary transition-colors hover:bg-hover-elevated">
                <Mic className="h-5 w-5" />
              </button>
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-red-500 to-orange-500 text-white">
                <AudioWave />
              </button>
            </div>
          </div>
        </div>

        {/* Dropdowns Row */}
        <div className="mt-3 flex items-center gap-2">
          <button className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-foreground-secondary transition-colors hover:bg-hover">
            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span>Agent</span>
            <ChevronDown className="h-3 w-3 text-foreground-subtle" />
          </button>
          <button className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-foreground-secondary transition-colors hover:bg-hover">
            <div className="h-4 w-4 rounded bg-gradient-to-br from-cyan-400 to-green-400" />
            <span>GPT 5.5 Codex</span>
            <ChevronDown className="h-3 w-3 text-foreground-subtle" />
          </button>
          <button className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-foreground-secondary transition-colors hover:bg-hover">
            <span>Default</span>
            <ChevronDown className="h-3 w-3 text-foreground-subtle" />
          </button>
        </div>
      </div>
    </div>
  )
}

function PanelToggle() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3V21" />
    </svg>
  )
}

function AudioWave() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M4 12V10M8 12V8M12 12V6M16 12V8M20 12V10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M4 12V14M8 12V16M12 12V18M16 12V16M20 12V14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}
