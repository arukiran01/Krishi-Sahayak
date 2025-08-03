import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Mic, 
  Cloud, 
  Sun, 
  TrendingUp, 
  Users, 
  Settings, 
  Wifi, 
  WifiOff,
  ThermometerSun,
  Droplets,
  Volume2
} from "lucide-react";
import VoiceRecognition from "@/components/VoiceRecognition";
import WeatherWidget from "@/components/WeatherWidget";

const HomeScreen = () => {
  const navigate = useNavigate();
  const currentLanguage = localStorage.getItem("krishiLanguage") || "hi";
  const [isListening, setIsListening] = useState(false);
  const [isOnline] = useState(true);
  const [query, setQuery] = useState("");

  const handleVoiceResult = (text: string) => {
    setQuery(text);
    // Process the voice query
    setTimeout(() => {
      navigate("/query-processing", { 
        state: { 
          query: text,
          isVoice: true 
        } 
      });
    }, 500);
  };

  const toggleListening = () => {
    setIsListening(!isListening);
  };

  const weatherData = {
    temperature: "28°C",
    condition: "Partly Cloudy",
    humidity: "65%",
    tip: "Good day for spraying - low wind"
  };

  const quickActions = [
    {
      title: "Crop Advice",
      subtitle: "फसल सलाह",
      icon: "🌾",
      color: "bg-green-100 text-green-700",
      action: () => navigate("/advice-details?category=crop")
    },
    {
      title: "Weather",
      subtitle: "मौसम",
      icon: "☁️",
      color: "bg-blue-100 text-blue-700", 
      action: () => navigate("/advice-details?category=weather")
    },
    {
      title: "Market Prices",
      subtitle: "बाज़ार भाव",
      icon: "📈",
      color: "bg-orange-100 text-orange-700",
      action: () => navigate("/advice-details?category=prices")
    },
    {
      title: "Community Tips",
      subtitle: "समुदायिक सुझाव",
      icon: "👥",
      color: "bg-purple-100 text-purple-700",
      action: () => navigate("/community-tips")
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-background">
      {/* Header */}
      <div className="bg-white shadow-soft p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-primary">🌾 Krishi Sahayak</h1>
            <p className="text-sm text-muted-foreground">Your AI farming assistant</p>
          </div>
          <div className="flex items-center space-x-3">
            {/* Online Status */}
            <Badge variant={isOnline ? "default" : "secondary"} className="text-xs">
              {isOnline ? <Wifi className="w-3 h-3 mr-1" /> : <WifiOff className="w-3 h-3 mr-1" />}
              {isOnline ? "Online" : "Offline"}
            </Badge>
            
            {/* Settings */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/settings")}
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Weather Widget */}
        <WeatherWidget />

        {/* Voice Query Section */}
        <Card className="p-6 text-center shadow-medium">
          <h2 className="text-lg font-semibold text-primary mb-4">
            Ask Your Question / మీ ప్రశ్న అడగండి
          </h2>
          
          <VoiceRecognition 
            onResult={handleVoiceResult}
            isListening={isListening}
            onToggleListening={toggleListening}
            language={currentLanguage}
          />
          
          <p className="text-sm text-muted-foreground mt-4">
            Speak in Hindi, Telugu, or English / హిందీ, తెలుగు లేదా ఇంగ్లీష్‌లో మాట్లాడండి
          </p>
          
          <div className="mt-4 text-xs text-muted-foreground space-y-1">
            <p>"Cotton crop me keede kaise control kare?"</p>
            <p>"పత్తి పంటలో చీడపురుగుల నివారణ ఎలా చేయాలి?"</p>
            <p>"How to manage water for rice cultivation?"</p>
          </div>
        </Card>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Access / त्वरित पहुंच</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <Card
                key={index}
                className="p-4 cursor-pointer transition-all duration-200 hover:shadow-medium hover:scale-105"
                onClick={action.action}
              >
                <div className="text-center space-y-2">
                  <div className={`w-12 h-12 rounded-full ${action.color} flex items-center justify-center mx-auto text-2xl`}>
                    {action.icon}
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-sm">{action.title}</h3>
                    <p className="text-xs text-muted-foreground">{action.subtitle}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <Card className="p-4">
          <h3 className="font-semibold text-foreground mb-3">Recent Questions / हाल के सवाल</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
              <span className="text-sm text-foreground">When to water tomatoes?</span>
              <span className="text-xs text-muted-foreground">2 hrs ago</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
              <span className="text-sm text-foreground">Wheat market price today</span>
              <span className="text-xs text-muted-foreground">1 day ago</span>
            </div>
          </div>
        </Card>

        {/* Update Reminder */}
        {isOnline && (
          <Card className="p-4 bg-green-50 border-green-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Cloud className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-green-800">Data Updated</p>
                  <p className="text-xs text-green-600">Fresh insights available</p>
                </div>
              </div>
              <Badge variant="outline" className="text-green-700 border-green-300">
                Latest
              </Badge>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default HomeScreen;