import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user has completed onboarding
    const hasLanguage = localStorage.getItem("krishiLanguage");
    const hasUserType = localStorage.getItem("krishiUserType");
    
    if (hasLanguage && hasUserType) {
      // User has completed setup, go to home
      navigate("/home");
    }
  }, [navigate]);

  const startOnboarding = () => {
    navigate("/language-selection");
  };

  return (
    <div className="min-h-screen bg-gradient-background flex flex-col justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 text-6xl">🌾</div>
        <div className="absolute top-40 right-20 text-4xl">☁️</div>
        <div className="absolute bottom-40 left-20 text-5xl">🚜</div>
        <div className="absolute bottom-20 right-10 text-4xl">🌱</div>
      </div>

      <div className="max-w-md mx-auto text-center relative z-10">
        {/* Logo */}
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-primary rounded-full flex items-center justify-center text-4xl text-white shadow-strong">
          🌾
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-primary mb-2">कृषि सहायक</h1>
        <h2 className="text-2xl font-semibold text-primary/80 mb-4">Krishi Sahayak</h2>
        
        {/* Subtitle */}
        <p className="text-lg text-muted-foreground mb-8">
          Your AI-powered farming assistant that works offline
        </p>

        {/* Features */}
        <Card className="p-6 mb-8 shadow-medium">
          <div className="space-y-4 text-left">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🎤</span>
              <div>
                <h3 className="font-semibold text-foreground">Voice First</h3>
                <p className="text-sm text-muted-foreground">Ask questions in your local language</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📱</span>
              <div>
                <h3 className="font-semibold text-foreground">Works Offline</h3>
                <p className="text-sm text-muted-foreground">No internet? No problem!</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🧠</span>
              <div>
                <h3 className="font-semibold text-foreground">Smart Advice</h3>
                <p className="text-sm text-muted-foreground">AI-powered farming insights</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <span className="text-2xl">👥</span>
              <div>
                <h3 className="font-semibold text-foreground">Community Driven</h3>
                <p className="text-sm text-muted-foreground">Learn from fellow farmers</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Start Button */}
        <Button
          onClick={startOnboarding}
          size="lg"
          className="w-full h-14 text-lg bg-gradient-primary hover:opacity-90 shadow-soft"
        >
          Get Started / शुरू करें 🚀
        </Button>

        {/* Footer */}
        <p className="text-xs text-muted-foreground mt-6">
          Supporting farmers across India with AI technology
        </p>
      </div>
    </div>
  );
};

export default Index;
