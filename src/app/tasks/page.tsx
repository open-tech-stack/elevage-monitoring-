'use client'

import DashboardLayout from '@/components/layout/DashboardLayout'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { Calendar, Clock, Flag, Plus, Filter } from 'lucide-react'
import { useState } from 'react'

const tasks = [
  { id: 1, title: 'Feed all animals', priority: 'high', dueDate: 'Today', time: '08:00 AM', completed: false },
  { id: 2, title: 'Clean pens', priority: 'medium', dueDate: 'Today', time: '10:00 AM', completed: false },
  { id: 3, title: 'Vaccination - Sector A', priority: 'high', dueDate: 'Today', time: '02:00 PM', completed: false },
  { id: 4, title: 'Health checkup', priority: 'medium', dueDate: 'Tomorrow', time: '09:00 AM', completed: true },
  { id: 5, title: 'Order feed supplies', priority: 'low', dueDate: 'Tomorrow', time: '11:00 AM', completed: false },
]

export default function TasksPage() {
  const [taskList, setTaskList] = useState(tasks)

  const toggleTask = (id: number) => {
    setTaskList(prev => prev.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'text-red-500 bg-red-500/20'
      case 'medium': return 'text-yellow-500 bg-yellow-500/20'
      case 'low': return 'text-green-500 bg-green-500/20'
      default: return 'text-slate-500 bg-slate-500/20'
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Task Management
            </h1>
            <p className="text-slate-400 mt-1">Organize your daily farm operations</p>
          </div>
          <Button>
            <Plus size={16} className="mr-2" />
            Add Task
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Tasks */}
          <div className="lg:col-span-2">
            <Card title="Today's Tasks">
              <div className="space-y-3">
                {taskList.map((task) => (
                  <div key={task.id} className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg">
                    <Checkbox checked={task.completed} onChange={() => toggleTask(task.id)} />
                    <div className="flex-1">
                      <p className={`text-sm ${task.completed ? 'line-through text-slate-500' : 'text-white'}`}>
                        {task.title}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <div className="flex items-center gap-1">
                          <Calendar size={12} className="text-slate-400" />
                          <span className="text-xs text-slate-400">{task.dueDate}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={12} className="text-slate-400" />
                          <span className="text-xs text-slate-400">{task.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Calendar and Stats */}
          <div className="space-y-6">
            <Card title="Task Overview">
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">8</div>
                  <div className="text-sm text-slate-400">Pending Tasks</div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Completed</span>
                    <span className="text-white">4/12</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '33%' }} />
                  </div>
                </div>
              </div>
            </Card>

            <Card title="Upcoming Tasks">
              <div className="space-y-3">
                {[
                  { task: 'Weekly maintenance', date: 'Mar 15, 2026' },
                  { task: 'Vet visit', date: 'Mar 16, 2026' },
                  { task: 'Equipment check', date: 'Mar 18, 2026' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-2">
                    <Flag size={14} className="text-green-500" />
                    <div className="flex-1">
                      <p className="text-sm text-white">{item.task}</p>
                      <p className="text-xs text-slate-400">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}