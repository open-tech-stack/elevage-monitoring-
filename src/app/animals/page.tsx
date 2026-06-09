'use client'

import DashboardLayout from '@/components/layout/DashboardLayout'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { Plus, Search, Filter, MoreVertical, Activity, Weight, Calendar, Droplet } from 'lucide-react'
import { useState } from 'react'

const animals = [
  { id: 1, name: 'Bella', type: 'Cow', age: '2 years', weight: '450kg', health: 'Excellent', status: 'Healthy' },
  { id: 2, name: 'Max', type: 'Sheep', age: '1 year', weight: '65kg', health: 'Good', status: 'Vaccinated' },
  { id: 3, name: 'Luna', type: 'Goat', age: '6 months', weight: '35kg', health: 'Excellent', status: 'Growing' },
  { id: 4, name: 'Rocky', type: 'Pig', age: '8 months', weight: '120kg', health: 'Fair', status: 'Treatment needed' },
]

export default function AnimalsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Animal Management
            </h1>
            <p className="text-slate-400 mt-1">Track and manage your livestock</p>
          </div>
          <Button>
            <Plus size={16} className="mr-2" />
            Add Animal
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Animals', value: '156', icon: Activity, color: 'text-blue-500' },
            { label: 'Avg Weight', value: '245kg', icon: Weight, color: 'text-green-500' },
            { label: 'Breeding Cycle', value: '12 active', icon: Calendar, color: 'text-purple-500' },
            { label: 'Health Rate', value: '94%', icon: Droplet, color: 'text-cyan-500' },
          ].map((stat, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <stat.icon size={32} className={stat.color} />
              </div>
            </Card>
          ))}
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search animals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-green-500"
            />
          </div>
          <Button variant="outline">
            <Filter size={16} className="mr-2" />
            Filter
          </Button>
        </div>

        {/* Animals Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Age</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Weight</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Health</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {animals.map((animal, index) => (
                  <motion.tr
                    key={animal.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-3 px-4 text-sm text-white">#{animal.id}</td>
                    <td className="py-3 px-4 text-sm text-white font-medium">{animal.name}</td>
                    <td className="py-3 px-4 text-sm text-slate-300">{animal.type}</td>
                    <td className="py-3 px-4 text-sm text-slate-300">{animal.age}</td>
                    <td className="py-3 px-4 text-sm text-slate-300">{animal.weight}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        animal.health === 'Excellent' ? 'bg-green-500/20 text-green-400' :
                        animal.health === 'Good' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {animal.health}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-300">{animal.status}</td>
                    <td className="py-3 px-4">
                      <button className="text-slate-400 hover:text-white">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}