'use client'

import DashboardLayout from '@/components/layout/DashboardLayout'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { useState } from 'react'
import { User, Bell, Lock, Globe, Database, Shield, Mail, Smartphone, Moon, Sun, MessageCircle } from 'lucide-react'

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('profile')
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
  })

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'preferences', label: 'Preferences', icon: Globe },
    { id: 'data', label: 'Data Management', icon: Database },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
            Settings
          </h1>
          <p className="text-slate-400 mt-1">Manage your account preferences</p>
        </div>

        <div className="flex gap-6 flex-col lg:flex-row">
          {/* Sidebar */}
          <div className="lg:w-64 space-y-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  activeSection === section.id
                    ? 'bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/30 text-green-400'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <section.icon size={18} />
                <span className="text-sm">{section.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeSection === 'profile' && (
              <Card title="Profile Information">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-3xl">
                      JD
                    </div>
                    <div>
                      <Button variant="outline">Change Avatar</Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-slate-400 mb-2">Full Name</label>
                      <input type="text" defaultValue="John Doe" className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white" />
                    </div>
                    <div>
                      <label className="block text-sm text-slate-400 mb-2">Email</label>
                      <input type="email" defaultValue="john.doe@example.com" className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white" />
                    </div>
                    <div>
                      <label className="block text-sm text-slate-400 mb-2">Phone</label>
                      <input type="tel" defaultValue="+1 234 567 8900" className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white" />
                    </div>
                    <div>
                      <label className="block text-sm text-slate-400 mb-2">Farm Name</label>
                      <input type="text" defaultValue="Green Acres Farm" className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white" />
                    </div>
                  </div>
                  <Button className="mt-4">Save Changes</Button>
                </div>
              </Card>
            )}

            {activeSection === 'notifications' && (
              <Card title="Notification Preferences">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Mail size={20} className="text-green-500" />
                      <div>
                        <p className="text-white">Email Notifications</p>
                        <p className="text-xs text-slate-400">Receive updates via email</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setNotifications({ ...notifications, email: !notifications.email })}
                      className={`relative w-11 h-6 rounded-full transition-colors ${
                        notifications.email ? 'bg-green-500' : 'bg-slate-700'
                      }`}
                    >
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                        notifications.email ? 'right-1' : 'left-1'
                      }`} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Smartphone size={20} className="text-blue-500" />
                      <div>
                        <p className="text-white">Push Notifications</p>
                        <p className="text-xs text-slate-400">Real-time alerts on your device</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setNotifications({ ...notifications, push: !notifications.push })}
                      className={`relative w-11 h-6 rounded-full transition-colors ${
                        notifications.push ? 'bg-green-500' : 'bg-slate-700'
                      }`}
                    >
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                        notifications.push ? 'right-1' : 'left-1'
                      }`} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <MessageCircle size={20} className="text-purple-500" />
                      <div>
                        <p className="text-white">SMS Alerts</p>
                        <p className="text-xs text-slate-400">Critical alerts via SMS</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setNotifications({ ...notifications, sms: !notifications.sms })}
                      className={`relative w-11 h-6 rounded-full transition-colors ${
                        notifications.sms ? 'bg-green-500' : 'bg-slate-700'
                      }`}
                    >
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                        notifications.sms ? 'right-1' : 'left-1'
                      }`} />
                    </button>
                  </div>
                </div>
              </Card>
            )}

            {activeSection === 'security' && (
              <Card title="Security Settings">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Current Password</label>
                    <input type="password" className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white" />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">New Password</label>
                    <input type="password" className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white" />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Confirm New Password</label>
                    <input type="password" className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white" />
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg">
                    <Shield size={20} className="text-green-500" />
                    <div>
                      <p className="text-white">Two-Factor Authentication</p>
                      <p className="text-xs text-slate-400">Add an extra layer of security</p>
                    </div>
                    <Button variant="outline" className="ml-auto">Enable</Button>
                  </div>
                  <Button>Update Password</Button>
                </div>
              </Card>
            )}

            {activeSection === 'preferences' && (
              <Card title="Preferences">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Language</label>
                    <select className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white">
                      <option>English</option>
                      <option>French</option>
                      <option>Spanish</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-2">Time Zone</label>
                    <select className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white">
                      <option>UTC-5 (Eastern Time)</option>
                      <option>UTC-8 (Pacific Time)</option>
                      <option>UTC+0 (GMT)</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Moon size={20} className="text-purple-500" />
                      <div>
                        <p className="text-white">Dark Mode</p>
                        <p className="text-xs text-slate-400">Always enabled in this version</p>
                      </div>
                    </div>
                    <Sun size={20} className="text-yellow-500" />
                  </div>
                </div>
              </Card>
            )}

            {activeSection === 'data' && (
              <Card title="Data Management">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
                    <div>
                      <p className="text-white">Export All Data</p>
                      <p className="text-xs text-slate-400">Download your farm data as CSV or PDF</p>
                    </div>
                    <Button variant="outline">Export</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
                    <div>
                      <p className="text-white">Backup Data</p>
                      <p className="text-xs text-slate-400">Last backup: Today, 10:00 AM</p>
                    </div>
                    <Button variant="outline">Backup Now</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div>
                      <p className="text-white">Delete Account</p>
                      <p className="text-xs text-red-400">This action cannot be undone</p>
                    </div>
                    <Button variant="outline" className="border-red-500 text-red-500 hover:bg-red-500/10">
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}