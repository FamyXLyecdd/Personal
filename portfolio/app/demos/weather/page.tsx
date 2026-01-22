"use client"

import { useState } from "react"
import { DemoShell } from "@/components/demo-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Cloud, CloudRain, Sun, CloudLightning } from "lucide-react"

export default function WeatherPage() {
  const [city, setCity] = useState("San Francisco")
  const [weather, setWeather] = useState({ temp: 72, condition: "Sunny", humidity: 45, wind: 12 })
  const [loading, setLoading] = useState(false)

  const handleSearch = () => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      const conditions = ["Sunny", "Cloudy", "Rainy", "Stormy"]
      const randomCondition = conditions[Math.floor(Math.random() * conditions.length)]
      const randomTemp = Math.floor(Math.random() * (90 - 40) + 40)
      setWeather({
        temp: randomTemp,
        condition: randomCondition,
        humidity: Math.floor(Math.random() * 100),
        wind: Math.floor(Math.random() * 30)
      })
      setLoading(false)
    }, 1000)
  }

  const getIcon = (condition: string) => {
    switch (condition) {
      case "Sunny": return <Sun className="h-16 w-16 text-yellow-500" />
      case "Cloudy": return <Cloud className="h-16 w-16 text-gray-500" />
      case "Rainy": return <CloudRain className="h-16 w-16 text-blue-500" />
      case "Stormy": return <CloudLightning className="h-16 w-16 text-purple-500" />
      default: return <Sun className="h-16 w-16 text-yellow-500" />
    }
  }

  return (
    <DemoShell title="Weather Widget" description="Simulated weather data fetching.">
      <div className="max-w-md mx-auto">
        <div className="flex gap-2 mb-6">
          <Input
             value={city}
             onChange={(e) => setCity(e.target.value)}
             placeholder="Enter city..."
          />
          <Button onClick={handleSearch} disabled={loading}>
            {loading ? "..." : "Search"}
          </Button>
        </div>

        <Card className="text-center py-8">
           <CardHeader>
             <CardTitle className="text-3xl">{city}</CardTitle>
           </CardHeader>
           <CardContent className="flex flex-col items-center gap-4">
              {getIcon(weather.condition)}
              <div className="text-6xl font-bold">{weather.temp}°</div>
              <div className="text-xl text-muted-foreground">{weather.condition}</div>

              <div className="grid grid-cols-2 gap-8 mt-4 w-full px-8">
                 <div className="flex flex-col items-center">
                    <span className="text-sm text-muted-foreground">Humidity</span>
                    <span className="font-bold">{weather.humidity}%</span>
                 </div>
                 <div className="flex flex-col items-center">
                    <span className="text-sm text-muted-foreground">Wind</span>
                    <span className="font-bold">{weather.wind} mph</span>
                 </div>
              </div>
           </CardContent>
        </Card>
      </div>
    </DemoShell>
  )
}
