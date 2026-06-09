'use client'

import Card from '../ui/Card'
import Button from '../ui/Button'
import { TrendingUp, Package, Syringe, Calendar, Download } from 'lucide-react'

const predictions = [
  { label: 'Treatments', value: '3 upcoming', icon: Syringe, trend: '+2' },
  { label: 'Expenses', value: '$2,450', icon: TrendingUp, trend: '-5%' },
  { label: 'Inventory', value: '82%', icon: Package, trend: '+12%' },
  { label: 'Growth Logs', value: '15 records', icon: Calendar, trend: 'updated' },
]

export default function Predictions() {
  return (
    <Card title="Predictions">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {predictions.map((pred, index) => (
            <div key={index} className="p-3 bg-slate-800/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <pred.icon size={16} className="text-green-500" />
                <span className="text-xs text-green-500">{pred.trend}</span>
              </div>
              <div className="text-xs text-slate-400">{pred.label}</div>
              <div className="text-sm font-semibold text-white">{pred.value}</div>
            </div>
          ))}
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1 text-sm">
            <Calendar size={14} className="mr-2" />
            Reminders
          </Button>
          <Button variant="outline" className="flex-1 text-sm">
            <Download size={14} className="mr-2" />
            Export
          </Button>
        </div>
      </div>
    </Card>
  )
}