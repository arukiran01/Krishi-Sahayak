import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Mic, Volume2, ArrowLeft, Brain, Search, CheckCircle } from "lucide-react";

const processingSteps = [
  { text: "Converting speech to text... / आवाज़ को टेक्स्ट में बदल रहे हैं...", duration: 1000 },
  { text: "Understanding your question... / आपके सवाल को समझ रहे हैं...", duration: 1500 },
  { text: "Searching knowledge base... / जानकारी खोज रहे हैं...", duration: 1200 },
  { text: "Generating advice... / सलाह तैयार कर रहे हैं...", duration: 1800 },
  { text: "Preparing audio response... / आवाज़ी जवाब तैयार कर रहे हैं...", duration: 1000 }
];

const QueryProcessing = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isListening, setIsListening] = useState(true);
  const [query, setQuery] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  // Simulate the query processing workflow
  useEffect(() => {
    // First phase: listening for 3 seconds
    const listeningTimer = setTimeout(() => {
      setIsListening(false);
      setQuery("When should I water my tomato plants? / टमाटर के पौधों को कब पानी देना चाहिए?");
      
      // Start processing steps
      processSteps();
    }, 3000);

    return () => clearTimeout(listeningTimer);
  }, []);

  const processSteps = () => {
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        const next = prev + 1;
        setProgress((next / processingSteps.length) * 100);
        
        if (next >= processingSteps.length) {
          clearInterval(stepInterval);
          setTimeout(() => {
            setIsComplete(true);
            setTimeout(() => {
              navigate("/advice-details", { 
                state: { 
                  query: "When should I water my tomato plants?",
                  answer: "Water tomato plants early morning or late evening. Check soil moisture 2 inches deep - if dry, water deeply.",
                  category: "crop"
                }
              });
            }, 2000);
          }, 500);
        }
        
        return next;
      });
    }, processingSteps[currentStep]?.duration || 1200);
  };

  const handleStopListening = () => {
    if (isListening) {
      setIsListening(false);
      setQuery("मेरे गेहूं की फसल में पीले धब्बे क्यों आ रहे हैं?");
      processSteps();
    }
  };

  const handleCancel = () => {
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-background p-4">
      {/* Header */}
      <div className="flex items-center mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCancel}
          className="mr-4"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold text-primary">Processing Query / सवाल प्रोसेस कर रहे हैं</h1>
      </div>

      <div className="max-w-md mx-auto space-y-6">
        {/* Listening Phase */}
        {isListening && (
          <Card className="p-8 text-center shadow-medium">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-primary rounded-full flex items-center justify-center text-white shadow-strong animate-pulse">
              <Mic className="w-12 h-12" />
            </div>
            
            <h2 className="text-xl font-bold text-primary mb-2">
              Listening... / सुन रहे हैं...
            </h2>
            <p className="text-muted-foreground mb-6">
              Speak your farming question clearly
            </p>

            {/* Audio Waveform Animation */}
            <div className="flex items-center justify-center space-x-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i}
                  className="w-1 bg-primary rounded-full animate-pulse"
                  style={{
                    height: `${Math.random() * 20 + 10}px`,
                    animationDelay: `${i * 0.1}s`
                  }}
                />
              ))}
            </div>

            <Button 
              onClick={handleStopListening}
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white"
            >
              Stop & Process / रुकें और प्रोसेस करें
            </Button>
          </Card>
        )}

        {/* Query Display */}
        {query && !isListening && (
          <Card className="p-4 bg-blue-50 border-blue-200">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Mic className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-blue-800 font-medium mb-1">Your Question:</p>
                <p className="text-blue-900">{query}</p>
              </div>
              <Button variant="ghost" size="sm" className="text-blue-600">
                <Volume2 className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        )}

        {/* Processing Phase */}
        {!isListening && !isComplete && (
          <Card className="p-6 shadow-medium">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-full flex items-center justify-center text-white shadow-soft">
                <Brain className="w-8 h-8 animate-pulse" />
              </div>
              <h2 className="text-lg font-bold text-primary">Processing with AI</h2>
              <p className="text-sm text-muted-foreground">Analyzing your farming question...</p>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <Progress value={progress} className="h-2 mb-2" />
              <p className="text-sm text-center text-muted-foreground">
                {Math.round(progress)}% Complete
              </p>
            </div>

            {/* Processing Steps */}
            <div className="space-y-3">
              {processingSteps.map((step, index) => (
                <div 
                  key={index}
                  className={`flex items-center space-x-3 p-2 rounded-lg transition-all ${
                    index < currentStep ? 'bg-green-50 text-green-700' :
                    index === currentStep ? 'bg-blue-50 text-blue-700' :
                    'text-muted-foreground'
                  }`}
                >
                  {index < currentStep ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : index === currentStep ? (
                    <Search className="w-4 h-4 animate-spin" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-muted-foreground/30" />
                  )}
                  <span className="text-sm">{step.text}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Completion Phase */}
        {isComplete && (
          <Card className="p-6 text-center shadow-medium bg-green-50 border-green-200">
            <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-bold text-green-800 mb-2">
              Ready! / तैयार!
            </h2>
            <p className="text-green-700 mb-4">
              Your farming advice is ready with audio explanation
            </p>
            <div className="animate-pulse text-sm text-green-600">
              Redirecting to answer... / जवाब पर ले जा रहे हैं...
            </div>
          </Card>
        )}

        {/* Cancel Button */}
        {!isComplete && (
          <div className="text-center">
            <Button 
              variant="ghost" 
              onClick={handleCancel}
              className="text-muted-foreground"
            >
              Cancel / रद्द करें
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QueryProcessing;