'use client'

import { useState } from 'react'
import Card from '../ui/Card'
import { MapPin, DollarSign, Maximize2 } from 'lucide-react'

export default function FarmInfoCard() {
  const [area, setArea] = useState('')
  const [budget, setBudget] = useState('')
  const [location, setLocation] = useState('')

  return (
    <Card title="Farm Info" icon={<MapPin size={20} />}>
      <div className="space-y-4">
        <div>
          <label className="flex items-center gap-2 text-sm text-slate-400 mb-2">
            <Maximize2 size={14} /> Area (Hectare)
          </label>
          <input
            type="number"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="Enter area in hectares"
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-green-500 text-white"
          />
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm text-slate-400 mb-2">
            <DollarSign size={14} /> Budget
          </label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="Enter budget"
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-green-500 text-white"
          />
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm text-slate-400 mb-2">
            <MapPin size={14} /> Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Farm location"
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-green-500 text-white"
          />
        </div>
      </div>
    </Card>
  )
}