'use client'

import { useState } from 'react'
import Card from '../ui/Card'
import { Checkbox } from '../ui/Checkbox'
import { Droplet, Syringe, Home, Activity, Utensils } from 'lucide-react'

const tasks = [
  { id: 'feed', label: 'Feed (2x)', icon: Utensils, completed: false },
  { id: 'water', label: 'Water', icon: Droplet, completed: false },
  { id: 'vaccinate', label: 'Vaccinate', icon: Syringe, completed: false },
  { id: 'clean', label: 'Clean Pen', icon: Home, completed: false },
  { id: 'health', label: 'Check Health', icon: Activity, completed: false },
]

export default function DailyTasks() {
  const [taskList, setTaskList] = useState(tasks)

  const toggleTask = (id: string) => {
    setTaskList(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  return (
    <Card title="Daily Tasks & Alerts">
      <div className="space-y-3">
        {taskList.map((task) => (
          <div key={task.id} className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg">
            <Checkbox
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <task.icon size={18} className="text-slate-400" />
            <span className={`flex-1 text-sm ${task.completed ? 'line-through text-slate-500' : 'text-white'}`}>
              {task.label}
            </span>
            {!task.completed && (
              <span className="text-xs text-red-400 animate-pulse">Pending</span>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}