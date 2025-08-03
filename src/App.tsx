import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import SplashScreen from "./pages/SplashScreen";
import LanguageSelection from "./pages/LanguageSelection";
import UserTypeSelection from "./pages/UserTypeSelection";
import InsightDownload from "./pages/InsightDownload";
import HomeScreen from "./pages/HomeScreen";
import QueryProcessing from "./pages/QueryProcessing";
import AdviceDetails from "./pages/AdviceDetails";
import CommunityTips from "./pages/CommunityTips";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/welcome" element={<Index />} />
          <Route path="/language-selection" element={<LanguageSelection />} />
          <Route path="/user-type" element={<UserTypeSelection />} />
          <Route path="/insight-download" element={<InsightDownload />} />
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/query-processing" element={<QueryProcessing />} />
          <Route path="/advice-details" element={<AdviceDetails />} />
          <Route path="/community-tips" element={<CommunityTips />} />
          <Route path="/settings" element={<Settings />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
