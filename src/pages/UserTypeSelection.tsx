import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

const userTypes = [
  {
    type: "farmer",
    title: "Farmer / किसान",
    description: "Get crop advice, weather updates & market prices",
    icon: "🌾",
    gradient: "from-green-100 to-green-50"
  },
  {
    type: "vendor", 
    title: "Vendor / व्यापारी",
    description: "Access market insights & price trends",
    icon: "🏪",
    gradient: "from-blue-100 to-blue-50"
  },
  {
    type: "financier",
    title: "Financier / वित्तदाता", 
    description: "Loan insights & farmer financial data",
    icon: "💰",
    gradient: "from-yellow-100 to-yellow-50"
  }
];

const UserTypeSelection = () => {
  const navigate = useNavigate();

  const handleUserTypeSelect = (userType: string) => {
    localStorage.setItem("krishiUserType", userType);
    navigate("/insight-download");
  };

  return (
    <div className="min-h-screen bg-gradient-background p-4 flex flex-col">
      {/* Header */}
      <div className="flex items-center mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="mr-4"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-primary">Who are you? / आप कौन हैं?</h1>
          <p className="text-muted-foreground">Choose your role to get personalized advice</p>
        </div>
      </div>

      {/* User Type Cards */}
      <div className="flex-1 space-y-6">
        {userTypes.map((user) => (
          <Card 
            key={user.type}
            className="p-6 cursor-pointer transition-all duration-300 hover:shadow-medium border-2 hover:border-primary/30"
            onClick={() => handleUserTypeSelect(user.type)}
          >
            <div className="flex items-center space-x-6">
              {/* Icon */}
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${user.gradient} flex items-center justify-center text-4xl shadow-soft`}>
                {user.icon}
              </div>
              
              {/* Content */}
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground mb-2">{user.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{user.description}</p>
              </div>

              {/* Arrow */}
              <div className="text-primary opacity-60">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Help Text */}
      <div className="text-center mt-6 p-4">
        <p className="text-sm text-muted-foreground">
          Don't worry, you can change this later in settings
        </p>
      </div>
    </div>
  );
};

export default UserTypeSelection;