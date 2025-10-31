import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { useState } from "react";

interface OnboardingStep1Props {
  onNavigate: (page: string) => void;
  onDataUpdate: (data: { idea: string; concerns: string }) => void;
}

export function OnboardingStep1({ onNavigate, onDataUpdate }: OnboardingStep1Props) {
  const [idea, setIdea] = useState("");
  const [concerns, setConcerns] = useState("");

  const handleNext = () => {
    onDataUpdate({ idea, concerns });
    onNavigate('onboarding-2');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-8">
        {/* Progress Indicator */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-3 h-3 rounded-full bg-[#8B5CF6]"></div>
          <div className="w-3 h-3 rounded-full border-2 border-gray-300"></div>
          <div className="w-3 h-3 rounded-full border-2 border-gray-300"></div>
        </div>

        <div className="text-center mb-8">
          <p className="text-sm text-gray-500 mb-2">Step 1 of 3</p>
          <h1 className="text-3xl text-gray-900 mb-3">Tell us about an idea you're stuck on</h1>
          <p className="text-gray-600">We'll show you how Trybase works with a real example</p>
        </div>

        <div className="space-y-6 mb-8">
          {/* Idea Input */}
          <div>
            <label className="block text-gray-900 mb-2">
              What's your idea?
            </label>
            <Textarea
              placeholder="I want to build a tool that helps people..."
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              className="w-full min-h-32 rounded-md bg-gray-50 resize-none"
              maxLength={500}
            />
            <div className="text-right text-sm text-gray-500 mt-1">
              {idea.length}/500
            </div>
          </div>

          {/* Concerns Input */}
          <div>
            <label className="block text-gray-900 mb-2">
              Why do you think it won't work?
            </label>
            <Textarea
              placeholder="I'm worried that..."
              value={concerns}
              onChange={(e) => setConcerns(e.target.value)}
              className="w-full min-h-24 rounded-md bg-gray-50 resize-none"
              maxLength={300}
            />
            <div className="flex items-center justify-between mt-1">
              <p className="text-sm text-gray-500 italic">Be honest - we'll use this to understand your patterns</p>
              <div className="text-sm text-gray-500">
                {concerns.length}/300
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between">
          <button 
            onClick={() => onNavigate('dashboard')}
            className="text-gray-500 hover:text-gray-700"
          >
            Skip for now
          </button>
          <Button 
            onClick={handleNext}
            className="bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-md px-8"
            disabled={!idea.trim()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
