import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer } from "lucide-react";

interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: Array<{
    day: string;
    temp: number;
    condition: string;
    precipitation: number;
  }>;
  farmingAdvice: string;
}

const WeatherWidget = () => {
  const [weather, setWeather] = useState<WeatherData>({
    location: "Guntur, Andhra Pradesh",
    temperature: 28,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    forecast: [
      { day: "Today", temp: 28, condition: "partly-cloudy", precipitation: 20 },
      { day: "Tomorrow", temp: 30, condition: "sunny", precipitation: 10 },
      { day: "Wed", temp: 26, condition: "rainy", precipitation: 80 },
      { day: "Thu", temp: 25, condition: "rainy", precipitation: 90 },
      { day: "Fri", temp: 29, condition: "sunny", precipitation: 5 },
    ],
    farmingAdvice: "Good day for irrigation. Rain expected Wednesday - delay fertilizer application."
  });

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny':
        return <Sun className="w-6 h-6 text-yellow-500" />;
      case 'rainy':
        return <CloudRain className="w-6 h-6 text-blue-500" />;
      case 'partly-cloudy':
      default:
        return <Cloud className="w-6 h-6 text-gray-500" />;
    }
  };

  const getConditionBadge = (precipitation: number) => {
    if (precipitation > 70) return "bg-blue-100 text-blue-700 border-blue-200";
    if (precipitation > 30) return "bg-yellow-100 text-yellow-700 border-yellow-200";
    return "bg-green-100 text-green-700 border-green-200";
  };

  return (
    <Card className="p-4 shadow-medium">
      <div className="space-y-4">
        {/* Current Weather */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-foreground">Weather / వాతావరణం</h3>
            <p className="text-sm text-muted-foreground">{weather.location}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2">
              {getWeatherIcon(weather.forecast[0].condition)}
              <span className="text-2xl font-bold text-primary">{weather.temperature}°C</span>
            </div>
            <p className="text-sm text-muted-foreground">{weather.condition}</p>
          </div>
        </div>

        {/* Weather Details */}
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-2 bg-muted/30 rounded-lg">
            <Droplets className="w-4 h-4 mx-auto text-blue-500 mb-1" />
            <p className="text-xs text-muted-foreground">Humidity</p>
            <p className="text-sm font-medium">{weather.humidity}%</p>
          </div>
          <div className="text-center p-2 bg-muted/30 rounded-lg">
            <Wind className="w-4 h-4 mx-auto text-gray-500 mb-1" />
            <p className="text-xs text-muted-foreground">Wind</p>
            <p className="text-sm font-medium">{weather.windSpeed} km/h</p>
          </div>
          <div className="text-center p-2 bg-muted/30 rounded-lg">
            <CloudRain className="w-4 h-4 mx-auto text-blue-500 mb-1" />
            <p className="text-xs text-muted-foreground">Rain</p>
            <p className="text-sm font-medium">{weather.forecast[0].precipitation}%</p>
          </div>
        </div>

        {/* 5-Day Forecast */}
        <div>
          <h4 className="font-medium text-foreground mb-2">5-Day Forecast / 5 రోజుల సూచన</h4>
          <div className="grid grid-cols-5 gap-1">
            {weather.forecast.map((day, index) => (
              <div key={index} className="text-center p-2 bg-muted/20 rounded">
                <p className="text-xs text-muted-foreground mb-1">{day.day}</p>
                {getWeatherIcon(day.condition)}
                <p className="text-sm font-medium mt-1">{day.temp}°</p>
                <Badge className={`text-xs mt-1 ${getConditionBadge(day.precipitation)}`}>
                  {day.precipitation}%
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Farming Advice */}
        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
          <h4 className="font-medium text-green-800 mb-1 flex items-center">
            <Thermometer className="w-4 h-4 mr-2" />
            Farming Advice / వ్యవసాయ సలహా
          </h4>
          <p className="text-green-700 text-sm">{weather.farmingAdvice}</p>
        </div>
      </div>
    </Card>
  );
};

export default WeatherWidget;