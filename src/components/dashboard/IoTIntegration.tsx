'use client'

import Card from '../ui/Card'
import { 
  Wifi, Video, Scale, Thermometer, Droplet, 
  Smartphone, Camera, Cpu, Activity, Gauge,
  Zap, BarChart
} from 'lucide-react'

const iotDevices = [
  { name: 'Videos & Guides', icon: Video, status: 'online', color: 'text-blue-500' },
  { name: 'Weight Scale', icon: Scale, status: 'active', color: 'text-green-500' },
  { name: 'Temp Sensor', icon: Thermometer, status: 'online', color: 'text-red-500' },
  { name: 'Water Level', icon: Droplet, status: 'warning', color: 'text-cyan-500' },
  { name: 'Auto Feeder', icon: Smartphone, status: 'online', color: 'text-purple-500' },
  { name: 'Camera Check', icon: Camera, status: 'active', color: 'text-yellow-500' },
]

export default function IoTIntegration() {
  return (
    <Card title="IoT Integration" icon={<Wifi size={20} />}>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {iotDevices.map((device, index) => (
            <div key={index} className="flex items-center gap-2 p-2 bg-slate-800/50 rounded-lg">
              <device.icon size={16} className={device.color} />
              <span className="text-xs text-white flex-1">{device.name}</span>
              <div className={`w-2 h-2 rounded-full ${
                device.status === 'online' ? 'bg-green-500' :
                device.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
              }`} />
            </div>
          ))}
        </div>
        
        <div className="p-3 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-lg border border-purple-500/20">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Cpu size={14} className="text-purple-500" />
              <span className="text-xs font-medium">System Status</span>
            </div>
            <Zap size={12} className="text-yellow-500 animate-pulse" />
          </div>
          <div className="flex justify-between text-xs text-slate-400">
            <span>6 devices active</span>
            <span>98% uptime</span>
          </div>
        </div>
      </div>
    </Card>
  )
}