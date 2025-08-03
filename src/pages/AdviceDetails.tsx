import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  Volume2, 
  VolumeX, 
  ThumbsUp, 
  ThumbsDown, 
  Share2, 
  BookOpen,
  CheckCircle,
  AlertTriangle,
  Info
} from "lucide-react";

const AdviceDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);

  // Get data from navigation state or use defaults
  const queryData = location.state || {
    query: "When should I water my tomato plants?",
    answer: "Water tomato plants early morning (6-8 AM) or late evening (6-8 PM). Check soil moisture 2 inches deep - if dry, water deeply at the base.",
    category: "crop"
  };

  const adviceData = {
    query: queryData.query,
    shortAnswer: queryData.answer,
    detailedAnswer: {
      timing: "Best watering times are early morning (6-8 AM) or late evening (6-8 PM) when temperatures are cooler and evaporation is minimal.",
      method: "Water slowly and deeply at the base of the plant. Avoid watering leaves to prevent fungal diseases.",
      frequency: "Check soil moisture daily. Water when top 2 inches of soil feel dry to touch.",
      amount: "Provide 1-2 inches of water per week, including rainfall. Use drip irrigation or soaker hoses for best results.",
      signs: "Yellow lower leaves may indicate overwatering. Wilting during hot days may indicate underwatering."
    },
    confidence: 95,
    sources: ["Local Agricultural Extension", "Farming Best Practices DB", "Weather Data"],
    relatedTips: [
      "Mulch around tomato plants to retain moisture",
      "Install drip irrigation for consistent watering", 
      "Monitor soil pH - tomatoes prefer 6.0-6.8"
    ]
  };

  const handlePlayAudio = () => {
    setIsPlaying(!isPlaying);
    // Simulate audio playback
    if (!isPlaying) {
      setTimeout(() => setIsPlaying(false), 5000);
    }
  };

  const handleVote = (isHelpful: boolean) => {
    setHasVoted(true);
    // Store feedback
  };

  const handleShare = () => {
    navigator.share?.({
      title: "Farming Advice from Krishi Sahayak",
      text: adviceData.shortAnswer,
      url: window.location.href
    });
  };

  const getIconForCategory = (category: string) => {
    switch (category) {
      case "crop": return "🌾";
      case "weather": return "☁️";
      case "prices": return "📈";
      default: return "💡";
    }
  };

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
            <div className="flex items-center space-x-2">
              <span className="text-2xl">{getIconForCategory(queryData.category)}</span>
              <h1 className="text-lg font-bold text-primary">AI Farming Advice</h1>
              <Badge className="bg-green-100 text-green-700 text-xs">
                {adviceData.confidence}% Accurate
              </Badge>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleShare}>
            <Share2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Question Card */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-blue-600">❓</span>
            </div>
            <div className="flex-1">
              <p className="font-medium text-blue-900 mb-1">Your Question:</p>
              <p className="text-blue-800">{adviceData.query}</p>
            </div>
          </div>
        </Card>

        {/* Quick Answer Card */}
        <Card className="p-4 shadow-medium">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-lg font-bold text-primary flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
              Quick Answer / त्वरित उत्तर
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={handlePlayAudio}
              className="flex items-center space-x-2"
            >
              {isPlaying ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isPlaying ? "Stop" : "Play"}</span>
            </Button>
          </div>
          
          <p className="text-foreground leading-relaxed mb-4">
            {adviceData.shortAnswer}
          </p>

          {/* Audio Wave Animation */}
          {isPlaying && (
            <div className="flex items-center space-x-1 mb-4">
              <span className="text-sm text-muted-foreground mr-2">Playing audio:</span>
              {[...Array(8)].map((_, i) => (
                <div 
                  key={i}
                  className="w-1 bg-primary rounded-full animate-pulse"
                  style={{
                    height: `${Math.random() * 16 + 8}px`,
                    animationDelay: `${i * 0.1}s`
                  }}
                />
              ))}
            </div>
          )}

          {/* Confidence & Sources */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              <span>Confidence: {adviceData.confidence}%</span>
              <span>•</span>
              <span>Sources: {adviceData.sources.length}</span>
            </div>
            <Badge variant="outline" className="text-green-700 border-green-300">
              Verified ✓
            </Badge>
          </div>
        </Card>

        {/* Detailed Information Tabs */}
        <Card className="shadow-medium">
          <Tabs defaultValue="detailed" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="detailed" className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span>Detailed / विस्तृत</span>
              </TabsTrigger>
              <TabsTrigger value="explanation" className="flex items-center space-x-2">
                <Info className="w-4 h-4" />
                <span>Why? / क्यों?</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="detailed" className="p-4 space-y-4">
              <div className="space-y-4">
                <div className="p-3 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">⏰ Best Timing</h4>
                  <p className="text-green-700 text-sm">{adviceData.detailedAnswer.timing}</p>
                </div>
                
                <div className="p-3 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">💧 Watering Method</h4>
                  <p className="text-blue-700 text-sm">{adviceData.detailedAnswer.method}</p>
                </div>
                
                <div className="p-3 bg-orange-50 rounded-lg">
                  <h4 className="font-semibold text-orange-800 mb-2">📅 Frequency</h4>
                  <p className="text-orange-700 text-sm">{adviceData.detailedAnswer.frequency}</p>
                </div>

                <div className="p-3 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-2">🚨 Warning Signs</h4>
                  <p className="text-purple-700 text-sm">{adviceData.detailedAnswer.signs}</p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="explanation" className="p-4">
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                  <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-1">Why this timing?</h4>
                    <p className="text-blue-700 text-sm">
                      Morning and evening watering reduces evaporation loss and prevents leaf burn from hot sun.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-green-800 mb-1">Scientific basis</h4>
                    <p className="text-green-700 text-sm">
                      Based on plant physiology studies and local weather patterns for optimal water uptake.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-yellow-800 mb-1">Local considerations</h4>
                    <p className="text-yellow-700 text-sm">
                      Advice adjusted for your region's climate, soil type, and current weather conditions.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>

        {/* Related Tips */}
        <Card className="p-4 shadow-medium">
          <h3 className="font-bold text-primary mb-3">Related Tips / संबंधित सुझाव</h3>
          <div className="space-y-2">
            {adviceData.relatedTips.map((tip, index) => (
              <div key={index} className="flex items-center space-x-3 p-2 bg-muted/50 rounded-lg">
                <span className="text-primary">💡</span>
                <span className="text-sm text-foreground">{tip}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Feedback */}
        <Card className="p-4 shadow-medium">
          <h3 className="font-bold text-primary mb-3">Was this helpful? / क्या यह मददगार था?</h3>
          {!hasVoted ? (
            <div className="flex space-x-4">
              <Button
                variant="outline"
                onClick={() => handleVote(true)}
                className="flex-1 border-green-300 text-green-700 hover:bg-green-50"
              >
                <ThumbsUp className="w-4 h-4 mr-2" />
                Yes / हाँ
              </Button>
              <Button
                variant="outline"
                onClick={() => handleVote(false)}
                className="flex-1 border-red-300 text-red-700 hover:bg-red-50"
              >
                <ThumbsDown className="w-4 h-4 mr-2" />
                No / नहीं
              </Button>
            </div>
          ) : (
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-green-700 font-medium">Thank you for your feedback! 🙏</p>
              <p className="text-green-600 text-sm">Your input helps improve our AI farming advice</p>
            </div>
          )}
        </Card>

        {/* Ask Another Question */}
        <Button
          onClick={() => navigate("/home")}
          className="w-full h-12 bg-gradient-primary hover:opacity-90 shadow-soft"
        >
          Ask Another Question / दूसरा सवाल पूछें 🎤
        </Button>
      </div>
    </div>
  );
};

export default AdviceDetails;