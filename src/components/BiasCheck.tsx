import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { X, AlertTriangle } from "lucide-react";
import { useState } from "react";

interface BiasCheckProps {
  onNavigate: (page: string) => void;
  onClose?: () => void;
}

export function BiasCheck({ onNavigate, onClose }: BiasCheckProps) {
  const [researched, setResearched] = useState("");
  const [oneWeekTest, setOneWeekTest] = useState("");
  const [fearLogic, setFearLogic] = useState([5]);
  const [killReason, setKillReason] = useState("");

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-[#8B5CF6] border-r-transparent rounded-full"></div>
            </div>
            <h2 className="text-2xl text-gray-900">Before you kill this idea...</h2>
          </div>
          <button 
            onClick={onClose || (() => onNavigate('validation-results'))}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Pattern Alert */}
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-lg p-6 mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-orange-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-gray-900 mb-2">
                  <strong>Pattern Detected:</strong> You've killed 4 ideas for "too competitive" in the past 2 months.
                </p>
                <p className="text-gray-700">
                  But you haven't tested any of them. Is this fear or fact?
                </p>
              </div>
            </div>
          </div>

          {/* Reflection Questions */}
          <div className="space-y-6 mb-6">
            <div>
              <Label className="text-gray-900 mb-3 block">
                Did you actually research the competition or just assume?
              </Label>
              <RadioGroup value={researched} onValueChange={setResearched}>
                <div className="flex items-center space-x-2 mb-2">
                  <RadioGroupItem value="yes" id="research-yes" />
                  <Label htmlFor="research-yes" className="cursor-pointer">Yes, I researched thoroughly</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="research-no" />
                  <Label htmlFor="research-no" className="cursor-pointer">No, it's mostly assumption</Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label className="text-gray-900 mb-3 block">
                What's ONE small thing you could test in 1 week?
              </Label>
              <Input
                type="text"
                placeholder="e.g., Interview 5 potential users, create a simple landing page..."
                value={oneWeekTest}
                onChange={(e) => setOneWeekTest(e.target.value)}
                className="w-full rounded-md bg-gray-50"
              />
            </div>

            <div>
              <Label className="text-gray-900 mb-3 block">
                On a scale of 1-10, how much is fear vs. logic?
              </Label>
              <div className="px-2">
                <Slider
                  value={fearLogic}
                  onValueChange={setFearLogic}
                  min={1}
                  max={10}
                  step={1}
                  className="mb-2"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Pure Fear (1)</span>
                  <span className="text-base text-gray-900">{fearLogic[0]}</span>
                  <span>Pure Logic (10)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Kill Reason (conditionally shown) */}
          {researched === "yes" && fearLogic[0] >= 7 && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <Label className="text-gray-900 mb-3 block">
                Why are you still killing this idea?
              </Label>
              <Input
                type="text"
                placeholder="Provide your reason..."
                value={killReason}
                onChange={(e) => setKillReason(e.target.value)}
                className="w-full rounded-md"
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <Button 
              onClick={() => onNavigate('experiment-setup')}
              className="w-full bg-green-600 hover:bg-green-700 text-white rounded-md py-6"
            >
              Actually, I'll Try It
            </Button>
            <button 
              onClick={() => onNavigate('graveyard')}
              className="w-full text-red-600 hover:text-red-700 py-3"
              disabled={researched === "yes" && fearLogic[0] >= 7 && !killReason.trim()}
            >
              Still Want to Kill It
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
