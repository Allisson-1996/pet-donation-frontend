"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Star } from "lucide-react"

interface EventsScreenProps {
  onNavigate: (screen: "welcome" | "explore" | "events") => void
}

export function EventsScreen({ onNavigate }: EventsScreenProps) {
  const events = [
    {
      id: 1,
      title: "Pet Adoption Fair",
      description: "Meet dozens of adorable pets looking for their forever homes",
      rating: 4.2,
      coins: 570,
      image: "🐩",
      color: "from-red-400 to-pink-500",
    },
    {
      id: 2,
      title: "Dog Training Workshop",
      description: "Learn essential training techniques for your new companion",
      rating: 4.8,
      coins: 760,
      image: "🏐",
      color: "from-green-400 to-blue-500",
    },
  ]

  return (
    <Card className="w-full max-w-sm mx-auto bg-white border-none shadow-2xl overflow-hidden">
      {/* Status Bar */}
      <div className="flex justify-between items-center p-4 bg-blue-600 text-white text-sm">
        <span className="font-medium">9:41</span>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs">🐕</div>
            <span className="text-xs">Kenjiro</span>
          </div>
          <Badge className="bg-yellow-400 text-yellow-900 text-xs">😺🏐</Badge>
        </div>
      </div>

      {/* Header */}
      <div className="bg-blue-600 text-white px-6 pb-6">
        <h1 className="text-xl font-bold mb-2"> Eventos de Adopciòn  </h1>
      </div>

      {/* Content */}
      <div className="p-6 bg-gray-50 min-h-96">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input placeholder="Search Events" className="pl-10 bg-white border-gray-200" />
          <Button size="sm" className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600">
            🔧
          </Button>
        </div>

        {/* Popular Events Section */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Eventos Populares</h2>
          <Button variant="ghost" className="text-blue-600 text-sm">
            Ver màs
          </Button>
        </div>

        {/* Event Cards */}
        <div className="space-y-4 mb-20">
          {events.map((event) => (
            <Card key={event.id} className="overflow-hidden shadow-md">
              <div
                className={`h-32 bg-gradient-to-br ${event.color} flex items-center justify-center text-4xl relative`}
              >
                {event.image}
                <div className="absolute top-3 right-3">
                  <Badge className="bg-white/20 text-white">
                    <Star className="w-3 h-3 mr-1 fill-current" />
                    {event.rating}
                  </Badge>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">{event.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{event.description}</p>
                <div className="flex justify-between items-center">
                  <Badge className="bg-yellow-100 text-yellow-800">💰 {event.coins}</Badge>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Join Now
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2">
          <div className="bg-blue-600 rounded-full px-6 py-3 flex items-center gap-4 shadow-lg">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-blue-500"
              onClick={() => onNavigate("welcome")}
            >
              🏠
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-blue-500"
              onClick={() => onNavigate("explore")}
            >
              🔍
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-blue-500">
              📅
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-blue-500">
              ⚙️
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
