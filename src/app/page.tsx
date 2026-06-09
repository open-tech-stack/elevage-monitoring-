'use client'

import { SidebarProvider } from '@/components/providers/SidebarProvider'
import DashboardLayout from '@/components/layout/DashboardLayout'
import UserProfileCard from '@/components/dashboard/UserProfileCard'
import FarmInfoCard from '@/components/dashboard/FarmInfoCard'
import DailyTasks from '@/components/dashboard/DailyTasks'
import AnimalTracking from '@/components/dashboard/AnimalTracking'
import Predictions from '@/components/dashboard/Predictions'
import Marketplace from '@/components/dashboard/Marketplace'
import IoTIntegration from '@/components/dashboard/IoTIntegration'

export default function Home() {
  return (
    <SidebarProvider>
      <DashboardLayout>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            <UserProfileCard />
            <FarmInfoCard />
            <DailyTasks />
          </div>
          
          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            <AnimalTracking />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Predictions />
              <Marketplace />
            </div>
            <IoTIntegration />
          </div>
        </div>
      </DashboardLayout>
    </SidebarProvider>
  )
}