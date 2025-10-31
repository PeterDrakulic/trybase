import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { Rocket, X } from "lucide-react";
import { useState } from "react";

interface OnboardingStep3Props {
  onNavigate: (page: string) => void;
}

export function OnboardingStep3({ onNavigate }: OnboardingStep3Props) {
  const [killReason, setKillReason] = useState("");
  const [killReasons, setKillReasons] = useState({
    competitive: false,
    profitable: false,
    complex: false,
    other: false
  });

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-lg shadow-lg p-8">
        {/* Progress Indicator */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-3 h-3 rounded-full bg-[#8B5CF6]"></div>
          <div className="w-3 h-3 rounded-full bg-[#8B5CF6]"></div>
          <div className="w-3 h-3 rounded-full bg-[#8B5CF6]"></div>
        </div>

        <div className="text-center mb-8">
          <p className="text-sm text-gray-500 mb-2">Step 3 of 3</p>
          <h1 className="text-3xl text-gray-900 mb-3">Time to decide</h1>
          <p className="text-gray-600">No saving for later. Either commit to trying or explicitly kill it.</p>
        </div>

        {/* Decision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Try Card */}
          <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-green-500 transition-colors cursor-pointer group">
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4 group-hover:bg-green-200 transition-colors">
              <Rocket className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl text-gray-900 mb-3">Try for 2 Weeks</h3>
            <p className="text-gray-600 mb-4">
              Commit to one small experiment. We'll check in at Day 3, 7, and 14.
            </p>
            <div className="mb-6">
              <p className="text-sm text-gray-700 mb-2">Example actions:</p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Build a landing page</li>
                <li>• Interview 5 people</li>
                <li>• Test basic prototype</li>
              </ul>
            </div>
            <Button 
              onClick={() => onNavigate('dashboard')}
              className="w-full bg-green-600 hover:bg-green-700 text-white rounded-md"
            >
              I'll Try It
            </Button>
          </div>

          {/* Kill Card */}
          <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-red-500 transition-colors group">
            <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4 group-hover:bg-red-200 transition-colors">
              <X className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl text-gray-900 mb-3">Kill It</h3>
            <p className="text-gray-600 mb-4">
              That's okay! Tell us why so we can spot patterns later.
            </p>
            
            <div className="space-y-4 mb-4">
              <Textarea
                placeholder="Why are you killing this idea?"
                value={killReason}
                onChange={(e) => setKillReason(e.target.value)}
                className="w-full min-h-20 rounded-md bg-gray-50 resize-none"
              />
              
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="competitive"
                    checked={killReasons.competitive}
                    onCheckedChange={(checked) => setKillReasons(prev => ({ ...prev, competitive: checked as boolean }))}
                  />
                  <label htmlFor="competitive" className="text-sm text-gray-700 cursor-pointer">
                    Too competitive
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="profitable"
                    checked={killReasons.profitable}
                    onCheckedChange={(checked) => setKillReasons(prev => ({ ...prev, profitable: checked as boolean }))}
                  />
                  <label htmlFor="profitable" className="text-sm text-gray-700 cursor-pointer">
                    Not profitable
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="complex"
                    checked={killReasons.complex}
                    onCheckedChange={(checked) => setKillReasons(prev => ({ ...prev, complex: checked as boolean }))}
                  />
                  <label htmlFor="complex" className="text-sm text-gray-700 cursor-pointer">
                    Too hard to build
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="other"
                    checked={killReasons.other}
                    onCheckedChange={(checked) => setKillReasons(prev => ({ ...prev, other: checked as boolean }))}
                  />
                  <label htmlFor="other" className="text-sm text-gray-700 cursor-pointer">
                    Other
                  </label>
                </div>
              </div>
            </div>

            <Button 
              onClick={() => onNavigate('dashboard')}
              variant="outline"
              className="w-full border-red-500 text-red-600 hover:bg-red-50 rounded-md"
              disabled={!killReason.trim()}
            >
              Kill & Learn
            </Button>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="text-center text-gray-600">
          👋 You can change your mind later, but you must choose now.
        </div>
      </div>
    </div>
  );
}
