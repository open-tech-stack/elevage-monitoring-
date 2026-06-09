'use client'

import DashboardLayout from '@/components/layout/DashboardLayout'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { MessageCircle, Users, Award, ThumbsUp, MessageSquare, Share2 } from 'lucide-react'
import { useState } from 'react'

const discussions = [
  { id: 1, author: 'John Farmer', topic: 'Best practices for organic farming', likes: 45, replies: 23, time: '2 hours ago', avatar: '👨‍🌾' },
  { id: 2, author: 'Dr. Sarah', topic: 'Common diseases in cattle - Prevention tips', likes: 89, replies: 56, time: '5 hours ago', avatar: '👩‍⚕️' },
  { id: 3, author: 'Mike Ranch', topic: 'Feed optimization strategies', likes: 34, replies: 18, time: 'Yesterday', avatar: '👨‍🌾' },
]

const leaderboard = [
  { name: 'Expert Farmer', points: 2450, rank: 1, badge: '🥇' },
  { name: 'VetPro', points: 2120, rank: 2, badge: '🥈' },
  { name: 'AgriMaster', points: 1980, rank: 3, badge: '🥉' },
  { name: 'GreenThumb', points: 1750, rank: 4 },
  { name: 'LivestockPro', points: 1620, rank: 5 },
]

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState('discussions')

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Community
            </h1>
            <p className="text-slate-400 mt-1">Connect with farmers and experts worldwide</p>
          </div>
          <Button>
            <MessageCircle size={16} className="mr-2" />
            New Post
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="text-center p-4">
            <Users size={24} className="text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">2,345</div>
            <div className="text-sm text-slate-400">Active Members</div>
          </Card>
          <Card className="text-center p-4">
            <MessageSquare size={24} className="text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">156</div>
            <div className="text-sm text-slate-400">Discussions Today</div>
          </Card>
          <Card className="text-center p-4">
            <Award size={24} className="text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">89</div>
            <div className="text-sm text-slate-400">Online Experts</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Discussions */}
          <div className="lg:col-span-2">
            <div className="flex gap-2 mb-4">
              <Button variant={activeTab === 'discussions' ? 'primary' : 'outline'} onClick={() => setActiveTab('discussions')}>
                Discussions
              </Button>
              <Button variant={activeTab === 'expert' ? 'primary' : 'outline'} onClick={() => setActiveTab('expert')}>
                Expert Advice
              </Button>
            </div>

            <Card>
              <div className="space-y-4">
                {discussions.map((discussion) => (
                  <div key={discussion.id} className="p-4 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-colors">
                    <div className="flex gap-3">
                      <div className="text-2xl">{discussion.avatar}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <span className="font-medium text-white">{discussion.author}</span>
                            <span className="text-xs text-slate-400 ml-2">{discussion.time}</span>
                          </div>
                          <div className="flex gap-2">
                            <button className="text-slate-400 hover:text-green-500">
                              <ThumbsUp size={16} />
                            </button>
                            <button className="text-slate-400 hover:text-green-500">
                              <Share2 size={16} />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-white mb-3">{discussion.topic}</p>
                        <div className="flex gap-4 text-xs text-slate-400">
                          <span>❤️ {discussion.likes} likes</span>
                          <span>💬 {discussion.replies} replies</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Leaderboard */}
          <div className="space-y-6">
            <Card title="Leaderboard">
              <div className="space-y-3">
                {leaderboard.map((member) => (
                  <div key={member.rank} className="flex items-center justify-between p-2">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-slate-400">#{member.rank}</span>
                      <span className="text-sm text-white">{member.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {member.badge && <span>{member.badge}</span>}
                      <span className="text-xs text-green-500">{member.points} pts</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Upcoming Events">
              <div className="space-y-3">
                {[
                  { event: 'Webinar: Modern Farming', date: 'Mar 20, 2026', attendees: 156 },
                  { event: 'Q&A with Experts', date: 'Mar 22, 2026', attendees: 89 },
                  { event: 'Virtual Farm Tour', date: 'Mar 25, 2026', attendees: 234 },
                ].map((event, index) => (
                  <div key={index} className="p-3 bg-slate-800/50 rounded-lg">
                    <p className="text-sm font-medium text-white">{event.event}</p>
                    <p className="text-xs text-slate-400 mt-1">{event.date}</p>
                    <p className="text-xs text-green-500 mt-1">{event.attendees} attending</p>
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