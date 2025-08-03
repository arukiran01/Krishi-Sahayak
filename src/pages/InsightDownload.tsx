import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Download, Wifi, WifiOff } from "lucide-react";

const downloadSteps = [
  { id: 1, text: "Getting your location... / आपका स्थान प्राप्त कर रहे हैं...", duration: 1000 },
  { id: 2, text: "Downloading weather data... / मौसम डेटा डाउनलोड कर रहे हैं...", duration: 1500 },
  { id: 3, text: "Fetching crop prices... / फसल की कीमतें ला रहे हैं...", duration: 1200 },
  { id: 4, text: "Loading local advice... / स्थानीय सलाह लोड कर रहे हैं...", duration: 1800 },
  { id: 5, text: "Setting up AI model... / AI मॉडल सेट कर रहे हैं...", duration: 2000 },
];

const InsightDownload = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isOnline] = useState(true); // Simulate online status

  useEffect(() => {
    if (currentStep < downloadSteps.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        setProgress(((currentStep + 1) / downloadSteps.length) * 100);
        
        if (currentStep + 1 === downloadSteps.length) {
          setTimeout(() => {
            setIsComplete(true);
          }, 500);
        }
      }, downloadSteps[currentStep]?.duration || 1000);

      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const handleContinue = () => {
    navigate("/home");
  };

  const handleOfflineMode = () => {
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-background p-4 flex flex-col justify-center">
      <Card className="p-8 shadow-medium max-w-md mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-full flex items-center justify-center text-3xl text-white shadow-soft">
            {isComplete ? "✅" : "📦"}
          </div>
          <h2 className="text-2xl font-bold text-primary mb-2">
            {isComplete ? "Ready to Farm! / खेती के लिए तैयार!" : "Preparing Your Data"}
          </h2>
          <p className="text-muted-foreground">
            {isComplete 
              ? "Your personalized farming insights are ready" 
              : "Getting latest farming insights for your area..."}
          </p>
        </div>

        {/* Connection Status */}
        <div className="flex items-center justify-center mb-6">
          <div className={`flex items-center px-3 py-1 rounded-full text-sm ${
            isOnline ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
          }`}>
            {isOnline ? <Wifi className="w-4 h-4 mr-2" /> : <WifiOff className="w-4 h-4 mr-2" />}
            {isOnline ? "Connected" : "Offline Mode"}
          </div>
        </div>

        {!isComplete ? (
          <>
            {/* Progress Bar */}
            <div className="mb-6">
              <Progress value={progress} className="h-3 mb-2" />
              <p className="text-sm text-center text-muted-foreground">
                {Math.round(progress)}% Complete
              </p>
            </div>

            {/* Current Step */}
            <div className="space-y-3 mb-6">
              {downloadSteps.map((step, index) => (
                <div 
                  key={step.id} 
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                    index < currentStep ? 'bg-green-50 text-green-700' :
                    index === currentStep ? 'bg-blue-50 text-blue-700' :
                    'bg-muted/50 text-muted-foreground'
                  }`}
                >
                  {index < currentStep ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : index === currentStep ? (
                    <Download className="w-5 h-5 animate-pulse" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30" />
                  )}
                  <span className="text-sm">{step.text}</span>
                </div>
              ))}
            </div>

            {/* Offline Option */}
            {!isOnline && (
              <Button 
                variant="outline" 
                onClick={handleOfflineMode}
                className="w-full mb-4"
              >
                Continue in Offline Mode / ऑफ़लाइन मोड में जारी रखें
              </Button>
            )}
          </>
        ) : (
          <>
            {/* Success State */}
            <div className="text-center mb-6">
              <div className="bg-green-50 rounded-lg p-4 mb-4">
                <p className="text-green-700 font-medium">
                  ✨ Downloaded 250MB of local farming data
                </p>
                <p className="text-green-600 text-sm mt-1">
                  Works offline for 30 days
                </p>
              </div>
            </div>

            <Button 
              onClick={handleContinue}
              className="w-full h-12 text-lg bg-gradient-primary hover:opacity-90 shadow-soft"
            >
              Start Farming! / खेती शुरू करें! 🚀
            </Button>
          </>
        )}

        {/* Footer Note */}
        <p className="text-xs text-center text-muted-foreground mt-4">
          This data will update automatically when connected to internet
        </p>
      </Card>
    </div>
  );
};

export default InsightDownload;