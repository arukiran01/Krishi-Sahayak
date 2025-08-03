import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SplashScreen = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
      setTimeout(() => {
        navigate("/language-selection");
      }, 1000);
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 text-6xl animate-fade-in">🌾</div>
        <div className="absolute top-20 right-20 text-4xl animate-fade-in" style={{ animationDelay: '0.5s' }}>🌱</div>
        <div className="absolute bottom-20 left-20 text-5xl animate-fade-in" style={{ animationDelay: '1s' }}>🚜</div>
        <div className="absolute bottom-10 right-10 text-4xl animate-fade-in" style={{ animationDelay: '1.5s' }}>☀️</div>
      </div>

      {/* Main Content */}
      <div className="text-center z-10">
        {/* Logo */}
        <div className={`transform transition-all duration-1000 ${isLoaded ? 'scale-110 translate-y-[-20px]' : 'scale-100'}`}>
          <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full shadow-strong flex items-center justify-center">
            <div className="text-6xl">🌾</div>
          </div>
        </div>

        {/* App Name */}
        <h1 className={`text-4xl font-bold text-white mb-4 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          Krishi Sahayak
        </h1>
        
        {/* Tagline */}
        <p className={`text-lg text-white/90 mb-8 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          Your AI Partner in Farming
        </p>
        
        {/* Loading Animation */}
        <div className={`transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            <div className="w-3 h-3 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-3 h-3 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
          <p className="text-white/80 mt-4 text-sm">Starting your farming journey...</p>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;