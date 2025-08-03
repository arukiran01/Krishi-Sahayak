import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mic, Volume2 } from "lucide-react";

const languages = [
  { code: "hi", name: "हिंदी", englishName: "Hindi", flag: "🇮🇳" },
  { code: "ta", name: "தமிழ்", englishName: "Tamil", flag: "🇮🇳" },
  { code: "te", name: "తెలుగు", englishName: "Telugu", flag: "🇮🇳" },
  { code: "bn", name: "বাংলা", englishName: "Bengali", flag: "🇮🇳" },
  { code: "mr", name: "मराठी", englishName: "Marathi", flag: "🇮🇳" },
  { code: "en", name: "English", englishName: "English", flag: "🇬🇧" },
];

const LanguageSelection = () => {
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);

  const handleLanguageSelect = (langCode: string) => {
    localStorage.setItem("krishiLanguage", langCode);
    navigate("/user-type");
  };

  const handleVoiceLanguage = () => {
    setIsListening(true);
    // Simulate voice recognition
    setTimeout(() => {
      setIsListening(false);
      // Auto-select Hindi for demo
      handleLanguageSelect("hi");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-background p-4 flex flex-col">
      {/* Header */}
      <div className="text-center py-8">
        <div className="text-6xl mb-4">🌾</div>
        <h1 className="text-3xl font-bold text-primary mb-2">कृषि सहायक</h1>
        <h2 className="text-xl text-primary/80">Krishi Sahayak</h2>
        <p className="text-muted-foreground mt-2">Your AI Partner in Farming</p>
      </div>

      {/* Language Selection */}
      <Card className="flex-1 p-6 shadow-medium">
        <h3 className="text-xl font-semibold text-center mb-6 text-foreground">
          Select Your Language / अपनी भाषा चुनें
        </h3>

        {/* Voice Option */}
        <div className="mb-8">
          <Button
            onClick={handleVoiceLanguage}
            variant="outline"
            size="lg"
            className="w-full h-16 text-lg border-2 border-primary/20 hover:border-primary hover:bg-primary/5"
            disabled={isListening}
          >
            <Mic className={`w-6 h-6 mr-3 ${isListening ? "animate-pulse text-primary" : ""}`} />
            {isListening ? "Listening... / सुन रहे हैं..." : "🎤 Say Your Language / अपनी भाषा बोलें"}
          </Button>
        </div>

        {/* Language Grid */}
        <div className="grid grid-cols-2 gap-4">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              onClick={() => handleLanguageSelect(lang.code)}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center p-4 border-2 border-muted hover:border-primary hover:bg-secondary/50 transition-all duration-200 hover:shadow-soft"
            >
              <div className="text-2xl mb-1">{lang.flag}</div>
              <div className="font-semibold text-lg">{lang.name}</div>
              <div className="text-sm text-muted-foreground">{lang.englishName}</div>
            </Button>
          ))}
        </div>

        {/* Audio Helper */}
        <div className="mt-8 text-center">
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Volume2 className="w-4 h-4 mr-2" />
            All instructions have audio support
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default LanguageSelection;