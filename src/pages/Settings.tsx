import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Globe, 
  User, 
  Bell, 
  Download, 
  Wifi, 
  Volume2, 
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  CheckCircle
} from "lucide-react";

const Settings = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [voiceResponse, setVoiceResponse] = useState(true);

  const currentLanguage = localStorage.getItem("krishiLanguage") || "hi";
  const currentUserType = localStorage.getItem("krishiUserType") || "farmer";

  const languages = {
    hi: "हिंदी (Hindi)",
    ta: "தமிழ் (Tamil)", 
    te: "తెలుగు (Telugu)",
    bn: "বাংলা (Bengali)",
    mr: "मराठी (Marathi)",
    en: "English"
  };

  const userTypes = {
    farmer: "Farmer / किसान",
    vendor: "Vendor / व्यापारी", 
    financier: "Financier / वित्तदाता"
  };

  const settingsGroups = [
    {
      title: "Account / खाता",
      items: [
        {
          icon: <Globe className="w-5 h-5" />,
          title: "Language / भाषा",
          subtitle: languages[currentLanguage as keyof typeof languages],
          action: () => navigate("/language-selection")
        },
        {
          icon: <User className="w-5 h-5" />,
          title: "User Type / उपयोगकर्ता प्रकार", 
          subtitle: userTypes[currentUserType as keyof typeof userTypes],
          action: () => navigate("/user-type")
        }
      ]
    },
    {
      title: "Preferences / प्राथमिकताएं",
      items: [
        {
          icon: <Bell className="w-5 h-5" />,
          title: "Weather Alerts / मौसम अलर्ट",
          subtitle: "Get daily weather notifications",
          toggle: true,
          value: notifications,
          onChange: setNotifications
        },
        {
          icon: <Volume2 className="w-5 h-5" />,
          title: "Voice Responses / आवाज़ी जवाब",
          subtitle: "Enable audio for all responses", 
          toggle: true,
          value: voiceResponse,
          onChange: setVoiceResponse
        },
        {
          icon: <Download className="w-5 h-5" />,
          title: "Auto Updates / स्वचालित अपडेट",
          subtitle: "Download new data automatically",
          toggle: true,
          value: autoUpdate,
          onChange: setAutoUpdate
        }
      ]
    },
    {
      title: "Data & Storage / डेटा और भंडारण",
      items: [
        {
          icon: <Wifi className="w-5 h-5" />,
          title: "Data Usage / डेटा उपयोग",
          subtitle: "View offline data and sync status",
          action: () => navigate("/data-usage")
        },
        {
          icon: <Download className="w-5 h-5" />,
          title: "Update Insights / जानकारी अपडेट करें",
          subtitle: "Download latest farming data",
          action: () => navigate("/insight-download")
        }
      ]
    },
    {
      title: "Support / सहायता",
      items: [
        {
          icon: <HelpCircle className="w-5 h-5" />,
          title: "Help & Tutorial / सहायता और ट्यूटोरियल",
          subtitle: "Learn how to use Krishi Sahayak",
          action: () => navigate("/help")
        },
        {
          icon: <Shield className="w-5 h-5" />,
          title: "Privacy Policy / गोपनीयता नीति",
          subtitle: "How we protect your data",
          action: () => window.open("/privacy", "_blank")
        }
      ]
    }
  ];

  const dataStats = {
    lastUpdate: "2 hours ago",
    dataSize: "250 MB",
    validUntil: "28 days",
    syncStatus: "Updated"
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
            <h1 className="text-lg font-bold text-primary flex items-center">
              <span className="text-2xl mr-2">⚙️</span>
              Settings / सेटिंग्स
            </h1>
            <p className="text-sm text-muted-foreground">
              Customize your farming experience
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Data Status Card */}
        <Card className="p-4 bg-green-50 border-green-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-green-800">Offline Data Status</h3>
            <Badge className="bg-green-100 text-green-700">
              <CheckCircle className="w-3 h-3 mr-1" />
              {dataStats.syncStatus}
            </Badge>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-green-600 font-medium">Last Updated</p>
              <p className="text-green-800">{dataStats.lastUpdate}</p>
            </div>
            <div>
              <p className="text-green-600 font-medium">Data Size</p>
              <p className="text-green-800">{dataStats.dataSize}</p>
            </div>
            <div>
              <p className="text-green-600 font-medium">Valid For</p>
              <p className="text-green-800">{dataStats.validUntil}</p>
            </div>
            <div>
              <p className="text-green-600 font-medium">Coverage</p>
              <p className="text-green-800">50km radius</p>
            </div>
          </div>
        </Card>

        {/* Settings Groups */}
        {settingsGroups.map((group, groupIndex) => (
          <div key={groupIndex}>
            <h2 className="text-sm font-semibold text-muted-foreground mb-3 px-1">
              {group.title}
            </h2>
            
            <Card className="shadow-medium">
              {group.items.map((item, index) => (
                <div key={index}>
                  <div 
                    className="flex items-center justify-between p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                    onClick={item.action}
                  >
                    <div className="flex items-center space-x-3 flex-1">
                      <div className="text-primary">{item.icon}</div>
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                      </div>
                    </div>
                    
                    {item.toggle ? (
                      <Switch 
                        checked={item.value}
                        onCheckedChange={item.onChange}
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                  
                  {index < group.items.length - 1 && (
                    <div className="border-b border-border ml-12" />
                  )}
                </div>
              ))}
            </Card>
          </div>
        ))}

        {/* Farm Profile Section */}
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3 px-1">
            Farm Profile / खेत प्रोफ़ाइल
          </h2>
          
          <Card className="p-4 shadow-medium">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Farm Size</span>
                <span className="text-sm font-medium">5 acres</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Primary Crop</span>
                <span className="text-sm font-medium">Wheat</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Soil Type</span>
                <span className="text-sm font-medium">Clay Loam</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Irrigation</span>
                <span className="text-sm font-medium">Tube Well</span>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={() => navigate("/edit-profile")}
            >
              Edit Farm Profile / खेत प्रोफ़ाइल संपादित करें
            </Button>
          </Card>
        </div>

        {/* About Section */}
        <Card className="p-4 text-center shadow-medium">
          <div className="text-4xl mb-2">🌾</div>
          <h3 className="font-bold text-primary mb-1">Krishi Sahayak</h3>
          <p className="text-sm text-muted-foreground mb-2">Version 1.0.0</p>
          <p className="text-xs text-muted-foreground">
            Your AI-powered farming assistant, built for Indian farmers
          </p>
        </Card>

        {/* Sign Out */}
        <Button
          variant="outline"
          className="w-full h-12 text-red-600 border-red-300 hover:bg-red-50"
          onClick={() => {
            localStorage.clear();
            navigate("/");
          }}
        >
          <LogOut className="w-5 h-5 mr-2" />
          Sign Out / साइन आउट
        </Button>
      </div>
    </div>
  );
};

export default Settings;