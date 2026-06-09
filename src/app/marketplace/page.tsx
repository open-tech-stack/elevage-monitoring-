'use client'

import DashboardLayout from '@/components/layout/DashboardLayout'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { ShoppingBag, Pill, Stethoscope, MessageCircle, Star, MapPin, DollarSign } from 'lucide-react'

const products = [
  { name: 'Organic Feed', price: '$45', rating: 4.8, seller: 'AgriSupply Co.', image: '🌾' },
  { name: 'Vaccine Pack', price: '$120', rating: 4.9, seller: 'VetMed Pro', image: '💉' },
  { name: 'Growth Hormone', price: '$89', rating: 4.7, seller: 'BioGrowth', image: '📈' },
  { name: 'Antibiotics', price: '$65', rating: 4.8, seller: 'HealthFarm', image: '💊' },
]

const experts = [
  { name: 'Dr. Sarah Johnson', specialty: 'Veterinary', rating: 4.9, online: true, price: '$50/consult' },
  { name: 'Prof. Michael Chen', specialty: 'Animal Nutrition', rating: 4.8, online: true, price: '$65/consult' },
  { name: 'Dr. Emily Brown', specialty: 'Breeding', rating: 4.9, online: false, price: '$55/consult' },
]

export default function MarketplacePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
            Marketplace
          </h1>
          <p className="text-slate-400 mt-1">Buy, sell, and connect with experts</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button variant="outline" className="flex-col py-4">
            <ShoppingBag size={24} className="mb-2" />
            <span className="text-sm">Buy Animals</span>
          </Button>
          <Button variant="outline" className="flex-col py-4">
            <Pill size={24} className="mb-2" />
            <span className="text-sm">Sell Animals</span>
          </Button>
          <Button variant="outline" className="flex-col py-4">
            <Stethoscope size={24} className="mb-2" />
            <span className="text-sm">Consult Expert</span>
          </Button>
          <Button variant="outline" className="flex-col py-4">
            <MessageCircle size={24} className="mb-2" />
            <span className="text-sm">Community</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Products */}
          <div className="lg:col-span-2">
            <Card title="Products & Supplies">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products.map((product, index) => (
                  <div key={index} className="p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="text-4xl">{product.image}</div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-white">{product.price}</div>
                        <div className="flex items-center gap-1 mt-1">
                          <Star size={12} className="text-yellow-500 fill-yellow-500" />
                          <span className="text-xs text-slate-400">{product.rating}</span>
                        </div>
                      </div>
                    </div>
                    <h3 className="font-semibold text-white mt-3">{product.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">{product.seller}</p>
                    <Button className="w-full mt-3 text-sm">Buy Now</Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Experts & Community */}
          <div className="space-y-6">
            <Card title="Online Experts">
              <div className="space-y-3">
                {experts.map((expert, index) => (
                  <div key={index} className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-white text-sm">{expert.name}</h4>
                        <p className="text-xs text-slate-400">{expert.specialty}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Star size={10} className="text-yellow-500 fill-yellow-500" />
                          <span className="text-xs text-slate-400">{expert.rating}</span>
                          <span className="text-xs text-green-500">{expert.price}</span>
                        </div>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${expert.online ? 'bg-green-500' : 'bg-slate-500'}`} />
                    </div>
                    <Button variant="outline" className="w-full mt-2 text-xs">Consult Now</Button>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Community Stats">
              <div className="space-y-2 text-center">
                <div className="text-3xl font-bold text-white">1,234</div>
                <div className="text-sm text-slate-400">Active Farmers</div>
                <div className="text-2xl font-bold text-white mt-4">89</div>
                <div className="text-sm text-slate-400">Online Now</div>
                <Button className="w-full mt-4">Join Community Chat</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}