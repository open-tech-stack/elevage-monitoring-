'use client'

import { useState } from 'react'
import Card from '../ui/Card'
import { User, Award } from 'lucide-react'

export default function UserProfileCard() {
  const [level, setLevel] = useState('intermediate')

  return (
    <Card title="User Profile" icon={<User size={20} />}>
      <div className="space-y-4">
        <div className="flex gap-3">
          {(['beginner', 'intermediate', 'expert'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevel(lvl)}
              className={`flex-1 py-2 rounded-lg capitalize transition-all duration-200 ${
                level === lvl
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <Award size={16} className="text-green-500" />
          <span>Experience Level: {level}</span>
        </div>
      </div>
    </Card>
  )
}