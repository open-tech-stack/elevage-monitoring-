'use client'

import DashboardLayout from '@/components/layout/DashboardLayout'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Wifi, Thermometer, Droplet, Scale, Video, Camera, Activity, Zap, Cpu, Power } from 'lucide-react'
import { useState } from 'react'

const devices = [
  { id: 1, name: 'Temperature Sensor', icon: Thermometer, location: 'Sector A', status: 'active', value: '24.5°C', unit: 'temp' },
  { id: 2, name: 'Humidity Sensor', icon: Droplet, location: 'Sector A', status: 'active', value: '65%', unit: 'humidity' },
  { id: 3, name: 'Weight Scale', icon: Scale, location: 'Weighing Station', status: 'active', value: '450kg', unit: 'weight' },
  { id: 4, name: 'Security Camera', icon: Camera, location: 'Main Pen', status: 'active', value: 'Live', unit: 'camera' },
  { id: 5, name: 'Auto Feeder', icon: Activity, location: 'Sector B', status: 'warning', value: 'Low feed', unit: 'alert' },
]

export default function IoTDevicesPage() {
  const [deviceStatus, setDeviceStatus] = useState(devices)

  const toggleDevice = (id: number) => {
    setDeviceStatus(prev => prev.map(device =>
      device.id === id 
        ? { ...device, status: device.status === 'active' ? 'inactive' : 'active' }
        : device
    ))
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              IoT Devices
            </h1>
            <p className="text-slate-400 mt-1">Monitor and control your smart farm</p>
          </div>
          <Button>
            <Wifi size={16} className="mr-2" />
            Connect Device
          </Button>
        </div>

        {/* System Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Active Devices</p>
                <p className="text-2xl font-bold text-white">5/8</p>
              </div>
              <Cpu size={32} className="text-green-500" />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">System Uptime</p>
                <p className="text-2xl font-bold text-white">99.8%</p>
              </div>
              <Zap size={32} className="text-yellow-500" />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Alerts Today</p>
                <p className="text-2xl font-bold text-white">2</p>
              </div>
              <Activity size={32} className="text-red-500" />
            </div>
          </Card>
        </div>

        {/* Devices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deviceStatus.map((device) => (
            <Card key={device.id} className="relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-1 h-full ${
                device.status === 'active' ? 'bg-green-500' : 
                device.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
              }`} />
              <div className="flex items-start justify-between">
                <div>
                  <device.icon size={32} className="text-green-500" />
                  <h3 className="font-semibold text-white mt-3">{device.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{device.location}</p>
                </div>
                <button onClick={() => toggleDevice(device.id)}>
                  <Power size={16} className={device.status === 'active' ? 'text-green-500' : 'text-slate-500'} />
                </button>
              </div>
              
              <div className="mt-4 pt-4 border-t border-slate-700">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Current Value</span>
                  <span className="text-lg font-bold text-white">{device.value}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm text-slate-400">Status</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    device.status === 'active' ? 'bg-green-500/20 text-green-400' :
                    device.status === 'warning' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {device.status}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Video Feed Section */}
        <Card title="Live Camera Feed" icon={<Video size={20} />}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="aspect-video bg-slate-800 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Camera size={48} className="text-slate-600 mx-auto mb-2" />
                <p className="text-slate-400">Camera 1 - Main Pen</p>
                <p className="text-xs text-slate-500 mt-1">Live Streaming</p>
              </div>
            </div>
            <div className="aspect-video bg-slate-800 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Camera size={48} className="text-slate-600 mx-auto mb-2" />
                <p className="text-slate-400">Camera 2 - Feeding Area</p>
                <p className="text-xs text-slate-500 mt-1">Live Streaming</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}