'use client'

import DashboardLayout from '@/components/layout/DashboardLayout'
import Card from '@/components/ui/Card'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, TrendingDown, DollarSign, Package, Activity } from 'lucide-react'

const weightData = [
  { month: 'Jan', weight: 450, health: 92 },
  { month: 'Feb', weight: 465, health: 94 },
  { month: 'Mar', weight: 480, health: 93 },
  { month: 'Apr', weight: 495, health: 95 },
  { month: 'May', weight: 510, health: 96 },
  { month: 'Jun', weight: 525, health: 97 },
]

const expenseData = [
  { category: 'Feed', amount: 4500 },
  { category: 'Medicines', amount: 1200 },
  { category: 'Equipment', amount: 800 },
  { category: 'Labor', amount: 3000 },
]

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b']

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
            Analytics & Insights
          </h1>
          <p className="text-slate-400 mt-1">Track your farm's performance metrics</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Revenue', value: '$42,500', change: '+12%', icon: DollarSign, trend: 'up' },
            { label: 'Total Expenses', value: '$9,500', change: '-3%', icon: TrendingDown, trend: 'down' },
            { label: 'Net Profit', value: '$33,000', change: '+15%', icon: TrendingUp, trend: 'up' },
            { label: 'Inventory Value', value: '$15,200', change: '+8%', icon: Package, trend: 'up' },
          ].map((metric, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">{metric.label}</p>
                  <p className="text-2xl font-bold text-white mt-1">{metric.value}</p>
                  <p className={`text-xs mt-1 ${metric.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                    {metric.change} from last month
                  </p>
                </div>
                <metric.icon size={32} className="text-green-500" />
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weight & Health Trends */}
          <Card title="Animal Health Trends">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weightData}>
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                <Line type="monotone" dataKey="weight" stroke="#10b981" name="Avg Weight (kg)" />
                <Line type="monotone" dataKey="health" stroke="#3b82f6" name="Health Score (%)" />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Expense Distribution */}
          <Card title="Expense Distribution">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="amount"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-4">
              {expenseData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                  <span className="text-xs text-slate-300">{item.category}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Monthly Performance */}
        <Card title="Monthly Performance">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weightData}>
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
              <Bar dataKey="weight" fill="#10b981" name="Production (kg)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </DashboardLayout>
  )
}