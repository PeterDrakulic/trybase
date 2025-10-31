import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { CheckCircle, AlertTriangle } from "lucide-react";
import { useState, useEffect } from "react";

interface OnboardingStep2Props {
  onNavigate: (page: string) => void;
}

export function OnboardingStep2({ onNavigate }: OnboardingStep2Props) {
  const [loading, setLoading] = useState(true);
  const [loadingText, setLoadingText] = useState("Researching similar solutions...");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const loadingMessages = [
      "Researching similar solutions...",
      "Analyzing competition...",
      "Checking market size...",
      "Calculating uniqueness score..."
    ];
    
    let messageIndex = 0;
    const messageInterval = setInterval(() => {
      messageIndex = (messageIndex + 1) % loadingMessages.length;
      setLoadingText(loadingMessages[messageIndex]);
    }, 2000);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(messageInterval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 150);

    return () => {
      clearInterval(messageInterval);
      clearInterval(progressInterval);
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-8">
          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-3 h-3 rounded-full bg-[#8B5CF6]"></div>
            <div className="w-3 h-3 rounded-full bg-[#8B5CF6]"></div>
            <div className="w-3 h-3 rounded-full border-2 border-gray-300"></div>
          </div>

          <div className="text-center mb-8">
            <p className="text-sm text-gray-500 mb-2">Step 2 of 3</p>
          </div>

          {/* Loading Animation */}
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 border-4 border-[#8B5CF6] border-t-transparent rounded-full animate-spin mb-8"></div>
            <p className="text-xl text-gray-900 mb-4">{loadingText}</p>
            <Progress value={progress} className="w-full max-w-md mb-4" />
            <p className="text-sm text-gray-500">~{Math.ceil((100 - progress) / 3)} seconds remaining</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg p-8">
        {/* Progress Indicator */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-3 h-3 rounded-full bg-[#8B5CF6]"></div>
          <div className="w-3 h-3 rounded-full bg-[#8B5CF6]"></div>
          <div className="w-3 h-3 rounded-full border-2 border-gray-300"></div>
        </div>

        <div className="text-center mb-8">
          <p className="text-sm text-gray-500 mb-2">Step 2 of 3</p>
          <h1 className="text-3xl text-gray-900 mb-3">Here's what we found</h1>
        </div>

        {/* Score Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Uniqueness Score */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <div className="text-sm text-green-700 mb-2">Uniqueness</div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-4xl text-green-900">7</span>
              <span className="text-xl text-green-700">/10</span>
            </div>
            <div className="w-full bg-green-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '70%' }}></div>
            </div>
          </div>

          {/* Market Size Score */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
            <div className="text-sm text-blue-700 mb-2">Market Size</div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-4xl text-blue-900">8</span>
              <span className="text-xl text-blue-700">/10</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
            </div>
          </div>

          {/* Competition Score */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 border border-orange-200">
            <div className="text-sm text-orange-700 mb-2">Competition</div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-4xl text-orange-900">6</span>
              <span className="text-xl text-orange-700">/10</span>
            </div>
            <div className="w-full bg-orange-200 rounded-full h-2">
              <div className="bg-orange-600 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
        </div>

        {/* Quick Insights */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h3 className="text-lg text-gray-900 mb-4">Quick Insights</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">Found 12 similar tools</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">145K monthly searches for related terms</span>
            </div>
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">High competition but room for unique positioning</span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-4">
          <Button 
            variant="outline"
            className="rounded-md"
          >
            See Full Report
          </Button>
          <Button 
            onClick={() => onNavigate('onboarding-3')}
            className="bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-md px-8"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
