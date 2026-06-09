'use client'

import Card from '../ui/Card'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Activity, TrendingUp, Droplet, Heart } from 'lucide-react'

const weightData = [
  { month: 'Jan', weight: 45 },
  { month: 'Feb', weight: 52 },
  { month: 'Mar', weight: 58 },
  { month: 'Apr', weight: 63 },
  { month: 'May', weight: 68 },
  { month: 'Jun', weight: 72 },
]

const healthStats = [
  { label: 'Health Status', value: 'Excellent', icon: Heart, color: 'text-green-500' },
  { label: 'Food Usage', value: '245 kg', icon: TrendingUp, color: 'text-blue-500' },
  { label: 'Breeding Cycle', value: 'Day 14/21', icon: Activity, color: 'text-purple-500' },
]

export default function AnimalTracking() {
  return (
    <Card title="Animal Tracking & Analytics">
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-slate-400 mb-3">Weight Graph</h4>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weightData}>
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="weight" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={{ fill: '#10b981' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          {healthStats.map((stat, index) => (
            <div key={index} className="text-center p-3 bg-slate-800/50 rounded-lg">
              <stat.icon className={`${stat.color} mx-auto mb-2`} size={20} />
              <div className="text-xs text-slate-400">{stat.label}</div>
              <div className="text-sm font-semibold text-white mt-1">{stat.value}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}