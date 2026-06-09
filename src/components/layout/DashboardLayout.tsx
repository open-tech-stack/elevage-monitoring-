'use client'

import { ReactNode } from 'react'
import { useSidebar } from '@/components/providers/SidebarProvider'
import Sidebar from './Sidebar'
import Header from './Header'

interface DashboardLayoutProps {
  children: ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { isCollapsed } = useSidebar()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950">
      <Sidebar />
      <div className={`transition-all duration-300 ${isCollapsed ? 'pl-20' : 'pl-64'}`}>
        <Header />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}