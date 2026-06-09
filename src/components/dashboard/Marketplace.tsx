'use client'

import Card from '../ui/Card'
import Button from '../ui/Button'
import { ShoppingCart, Users, MessageCircle, ShoppingBag, Pill, Stethoscope } from 'lucide-react'

export default function Marketplace() {
  return (
    <Card title="Marketplace & Experts">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="text-xs">
            <ShoppingBag size={14} className="mr-2" />
            Buy/Sell Animals
          </Button>
          <Button variant="outline" className="text-xs">
            <Pill size={14} className="mr-2" />
            Buy Feed & Drugs
          </Button>
          <Button variant="outline" className="text-xs">
            <Stethoscope size={14} className="mr-2" />
            Consult Online
          </Button>
          <Button variant="outline" className="text-xs">
            <MessageCircle size={14} className="mr-2" />
            Community Chat
          </Button>
        </div>
        
        <div className="p-3 bg-gradient-to-r from-green-600/10 to-emerald-600/10 rounded-lg border border-green-500/20">
          <div className="flex items-center gap-2 mb-2">
            <Users size={16} className="text-green-500" />
            <span className="text-sm font-medium">Active Community</span>
          </div>
          <p className="text-xs text-slate-400">234 farmers online now</p>
        </div>
      </div>
    </Card>
  )
}