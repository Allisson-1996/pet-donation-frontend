"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, MapPin } from "lucide-react"

interface ExploreScreenProps {
  onNavigate: (screen: "welcome" | "explore" | "events") => void
}

export function ExploreScreen({ onNavigate }: ExploreScreenProps) {
  const pets = [
    {
      id: 1,
      name: "Luna",
      type: "Golden Retriever",
      age: "2 years",
      location: "Local Shelter",
      emoji: "🐕",
      color: "from-orange-300 to-orange-400",
      coins: 1240,
    },
    {
      id: 2,
      name: "Milo",
      type: "Tabby Cat",
      age: "1 year",
      location: "Rescue Center",
      emoji: "🐱",
      color: "from-green-300 to-green-400",
      coins: 980,
    },
    {
      id: 3,
      name: "Buddy",
      type: "Beagle Mix",
      age: "3 years",
      location: "Foster Home",
      emoji: "🐶",
      color: "from-purple-300 to-purple-400",
      coins: 1560,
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
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs">👤</div>
          </div>
          <Badge className="bg-yellow-400 text-yellow-900 text-xs">💰</Badge>
        </div>
      </div>

      {/* Header */}
      <div className="bg-blue-600 text-white px-6 pb-6">
        <h1 className="text-xl font-bold mb-2">Encuentra tu mascota</h1>
      </div>

      {/* Content */}
      <div className="p-6 bg-gray-50 min-h-96">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Mascotas Disponibles</h2>
          <Button variant="ghost" className="text-blue-600 text-sm">
            View More
          </Button>
        </div>

        {/* Pet Cards */}
        <div className="space-y-4">
          {pets.map((pet) => (
            <Card key={pet.id} className="p-4 bg-white shadow-md">
              <div className="flex items-center gap-4">
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${pet.color} rounded-2xl flex items-center justify-center text-2xl shadow-md`}
                >
                  {pet.emoji}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{pet.name}</h3>
                  <p className="text-sm text-gray-600">{pet.type}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                    <MapPin className="w-3 h-3" />
                    {pet.location}
                  </div>
                </div>
                <div className="text-right">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 mb-2">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <div className="text-xs text-gray-600">Age: {pet.age}</div>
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
            <Button variant="ghost" size="sm" className="text-white hover:bg-blue-500">
              🔍
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-blue-500"
              onClick={() => onNavigate("events")}
            >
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
