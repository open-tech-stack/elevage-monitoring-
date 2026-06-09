'use client'

import { Bell, MessageCircle, User } from 'lucide-react'

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-xl border-b border-slate-800">
      <div className="flex items-center justify-between px-6 py-3">
        <div>
          <h1 className="text-xl font-semibold text-white">Dashboard</h1>
          <p className="text-xs text-slate-400">Welcome back, John</p>
        </div>

        <div className="flex items-center gap-2">
          <button className="relative p-2 rounded-lg hover:bg-slate-800 transition-colors">
            <Bell size={18} className="text-slate-400" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          
          <button className="p-2 rounded-lg hover:bg-slate-800 transition-colors">
            <MessageCircle size={18} className="text-slate-400" />
          </button>
          
          <div className="w-px h-6 bg-slate-700 mx-1" />
          
          <div className="flex items-center gap-2 ml-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-white">John Doe</p>
              <p className="text-xs text-slate-400">Farm Manager</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center cursor-pointer">
              <User size={14} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}