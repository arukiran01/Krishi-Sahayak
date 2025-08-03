import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  Volume2, 
  VolumeX, 
  ThumbsUp, 
  Share2, 
  Verified,
  MapPin,
  Clock,
  Filter
} from "lucide-react";

const communityTips = [
  {
    id: 1,
    farmer: "Ramesh Kumar",
    location: "Sonipat, Haryana",
    avatar: "RK",
    tip: "Neem oil spray works best for aphids on my mustard crop. Mix 2 tablespoons in 1 liter water and spray in evening.",
    audioTip: "नीम का तेल सरसों की फसल में माहू के लिए सबसे अच्छा है। 1 लीटर पानी में 2 चम्मच मिलाकर शाम को स्प्रे करें।",
    category: "Pest Control",
    likes: 45,
    verified: true,
    timeAgo: "2 hours ago",
    cropType: "Mustard",
    season: "Rabi"
  },
  {
    id: 2,
    farmer: "Priya Devi",
    location: "Kurnool, Andhra Pradesh", 
    avatar: "PD",
    tip: "For cotton, drip irrigation saves 40% water compared to flood irrigation. Also increases yield by 15-20%.",
    audioTip: "कपास के लिए ड्रिप सिंचाई से 40% पानी बचता है और उत्पादन 15-20% बढ़ता है।",
    category: "Water Management",
    likes: 62,
    verified: true,
    timeAgo: "5 hours ago",
    cropType: "Cotton",
    season: "Kharif"
  },
  {
    id: 3,
    farmer: "Suresh Patel",
    location: "Bharuch, Gujarat",
    avatar: "SP", 
    tip: "Rotate sugarcane with legumes like groundnut. It improves soil nitrogen and reduces pest buildup naturally.",
    audioTip: "गन्ने के साथ मूंगफली जैसी दलहनी फसल उगाएं। मिट्टी में नाइट्रोजन बढ़ता है और कीट कम होते हैं।",
    category: "Crop Rotation",
    likes: 38,
    verified: true,
    timeAgo: "1 day ago",
    cropType: "Sugarcane",
    season: "Annual"
  },
  {
    id: 4,
    farmer: "Lakshmi Menon",
    location: "Wayanad, Kerala",
    avatar: "LM",
    tip: "Coffee plants need shade during hot summer. Plant banana or silver oak trees for natural shade and extra income.",
    audioTip: "कॉफी के पौधों को गर्मी में छाया चाहिए। केला या चांदी ओक के पेड़ लगाएं।",
    category: "Agroforestry",
    likes: 29,
    verified: false,
    timeAgo: "2 days ago",
    cropType: "Coffee",
    season: "Perennial"
  }
];

const CommunityTips = () => {
  const navigate = useNavigate();
  const [playingTip, setPlayingTip] = useState<number | null>(null);
  const [filter, setFilter] = useState("all");

  const handlePlayAudio = (tipId: number) => {
    if (playingTip === tipId) {
      setPlayingTip(null);
    } else {
      setPlayingTip(tipId);
      // Simulate audio playback
      setTimeout(() => setPlayingTip(null), 4000);
    }
  };

  const handleLike = (tipId: number) => {
    // Handle like functionality
    console.log("Liked tip:", tipId);
  };

  const handleShare = (tip: any) => {
    navigator.share?.({
      title: `Farming Tip from ${tip.farmer}`,
      text: tip.tip,
      url: window.location.href
    });
  };

  const filteredTips = filter === "all" 
    ? communityTips 
    : communityTips.filter(tip => tip.category.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="min-h-screen bg-gradient-background">
      {/* Header */}
      <div className="bg-white shadow-soft p-4">
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/home")}
            className="mr-4"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-primary flex items-center">
              <span className="text-2xl mr-2">👥</span>
              Community Tips / समुदायिक सुझाव
            </h1>
            <p className="text-sm text-muted-foreground">
              Verified tips from experienced farmers
            </p>
          </div>
          <Button variant="ghost" size="sm">
            <Filter className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="p-4 bg-white border-b">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all" onClick={() => setFilter("all")}>All</TabsTrigger>
            <TabsTrigger value="pest" onClick={() => setFilter("pest")}>Pest Control</TabsTrigger>
            <TabsTrigger value="water" onClick={() => setFilter("water")}>Water</TabsTrigger>
            <TabsTrigger value="crop" onClick={() => setFilter("crop")}>Crops</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="p-4 space-y-4">
        {/* Tips List */}
        {filteredTips.map((tip) => (
          <Card key={tip.id} className="p-4 shadow-medium">
            {/* Farmer Info */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-primary text-white text-sm font-semibold">
                    {tip.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold text-foreground">{tip.farmer}</h4>
                    {tip.verified && (
                      <Verified className="w-4 h-4 text-blue-500" />
                    )}
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>{tip.location}</span>
                    <span>•</span>
                    <Clock className="w-3 h-3" />
                    <span>{tip.timeAgo}</span>
                  </div>
                </div>
              </div>
              
              {/* Category Badge */}
              <Badge variant="outline" className="text-xs">
                {tip.category}
              </Badge>
            </div>

            {/* Tip Content */}
            <div className="mb-4">
              <p className="text-foreground leading-relaxed mb-2">{tip.tip}</p>
              
              {/* Crop & Season Info */}
              <div className="flex items-center space-x-2 text-xs text-muted-foreground mb-3">
                <Badge variant="secondary" className="text-xs">
                  🌾 {tip.cropType}
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  📅 {tip.season}
                </Badge>
              </div>

              {/* Audio Tip */}
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-blue-800 text-sm mb-1">Audio in Hindi / हिंदी में:</p>
                    <p className="text-blue-700 text-sm">{tip.audioTip}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePlayAudio(tip.id)}
                    className="ml-3 border-blue-300 text-blue-700 hover:bg-blue-100"
                  >
                    {playingTip === tip.id ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </Button>
                </div>
                
                {/* Audio Wave Animation */}
                {playingTip === tip.id && (
                  <div className="flex items-center space-x-1 mt-2">
                    <span className="text-xs text-blue-600 mr-2">Playing:</span>
                    {[...Array(6)].map((_, i) => (
                      <div 
                        key={i}
                        className="w-1 bg-blue-500 rounded-full animate-pulse"
                        style={{
                          height: `${Math.random() * 12 + 6}px`,
                          animationDelay: `${i * 0.1}s`
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-3 border-t">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleLike(tip.id)}
                  className="text-muted-foreground hover:text-primary"
                >
                  <ThumbsUp className="w-4 h-4 mr-1" />
                  <span>{tip.likes}</span>
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleShare(tip)}
                  className="text-muted-foreground hover:text-primary"
                >
                  <Share2 className="w-4 h-4 mr-1" />
                  Share
                </Button>
              </div>

              {tip.verified && (
                <div className="flex items-center text-xs text-green-600">
                  <Verified className="w-3 h-3 mr-1" />
                  Verified by Experts
                </div>
              )}
            </div>
          </Card>
        ))}

        {/* No Tips Message */}
        {filteredTips.length === 0 && (
          <Card className="p-8 text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No tips found</h3>
            <p className="text-muted-foreground mb-4">
              No community tips found for this category.
            </p>
            <Button variant="outline" onClick={() => setFilter("all")}>
              View All Tips
            </Button>
          </Card>
        )}

        {/* Add Your Tip */}
        <Card className="p-4 bg-green-50 border-green-200">
          <div className="text-center">
            <div className="text-2xl mb-2">💡</div>
            <h3 className="font-semibold text-green-800 mb-2">
              Share Your Farming Tip / अपना अनुभव साझा करें
            </h3>
            <p className="text-green-700 text-sm mb-4">
              Help fellow farmers with your experience and get verified by experts
            </p>
            <Button 
              className="bg-green-600 hover:bg-green-700 text-white"
              onClick={() => navigate("/add-tip")}
            >
              Add Your Tip / टिप जोड़ें
            </Button>
          </div>
        </Card>

        {/* Back to Home */}
        <Button
          onClick={() => navigate("/home")}
          variant="outline"
          className="w-full h-12 text-primary border-primary hover:bg-primary hover:text-white"
        >
          Back to Home / होम पर वापस
        </Button>
      </div>
    </div>
  );
};

export default CommunityTips;