'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSidebar } from '@/components/providers/SidebarProvider'
import { 
  LayoutDashboard, 
  PawPrint, 
  Calendar, 
  ShoppingCart, 
  Wifi,
  TrendingUp,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut
} from 'lucide-react'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: PawPrint, label: 'Animals', href: '/animals' },
  { icon: Calendar, label: 'Tasks', href: '/tasks' },
  { icon: TrendingUp, label: 'Analytics', href: '/analytics' },
  { icon: ShoppingCart, label: 'Marketplace', href: '/marketplace' },
  { icon: Wifi, label: 'IoT Devices', href: '/iot' },
  { icon: Users, label: 'Community', href: '/community' },
  { icon: Settings, label: 'Settings', href: '/settings' },
]

export default function Sidebar() {
  const { isCollapsed, toggleSidebar } = useSidebar()
  const pathname = usePathname()

  return (
    <aside 
      className={`fixed left-0 top-0 h-screen bg-slate-900 border-r border-slate-800 transition-all duration-300 z-40
        ${isCollapsed ? 'w-20' : 'w-64'}`}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className={`p-5 border-b border-slate-800 flex items-center justify-between`}>
          <div className="flex items-center gap-2 overflow-hidden">
            <PawPrint className="text-green-500 flex-shrink-0" size={28} />
            {!isCollapsed && (
              <span className="text-lg font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent whitespace-nowrap">
                Elevage Manager
              </span>
            )}
          </div>
          <button
            onClick={toggleSidebar}
            className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors flex-shrink-0"
          >
            {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 cursor-pointer
                    ${isActive 
                      ? 'bg-green-600/20 text-green-400 border border-green-500/30' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                >
                  <item.icon size={20} className="flex-shrink-0" />
                  {!isCollapsed && (
                    <span className="text-sm font-medium">{item.label}</span>
                  )}
                </div>
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold text-white">JD</span>
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">John Doe</p>
                <p className="text-xs text-slate-400 truncate">Farm Manager</p>
              </div>
            )}
            {!isCollapsed && (
              <button className="text-slate-400 hover:text-white flex-shrink-0">
                <LogOut size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </aside>
  )
}