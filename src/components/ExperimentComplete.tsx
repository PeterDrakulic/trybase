import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Star, Trophy, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";

interface ExperimentCompleteProps {
  onNavigate: (page: string) => void;
}

export function ExperimentComplete({ onNavigate }: ExperimentCompleteProps) {
  const [showConfetti, setShowConfetti] = useState(true);
  const [rating, setRating] = useState(0);
  const [whatWorked, setWhatWorked] = useState("");
  const [whatDidnt, setWhatDidnt] = useState("");
  const [nextStep, setNextStep] = useState("");

  useEffect(() => {
    setTimeout(() => setShowConfetti(false), 3000);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-green-50 flex items-center justify-center p-6">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: '2s'
              }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: ['#8B5CF6', '#10B981', '#F59E0B', '#3B82F6'][Math.floor(Math.random() * 4)]
                }}
              />
            </div>
          ))}
        </div>
      )}

      <div className="w-full max-w-3xl bg-white rounded-lg shadow-2xl overflow-hidden">
        {/* Celebration Header */}
        <div className="bg-gradient-to-r from-purple-600 to-green-600 p-8 text-center text-white">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl mb-2">Experiment Complete! 🎉</h1>
          <p className="text-lg text-white/90">
            You tried for 2 weeks. That's a win regardless of outcome.
          </p>
        </div>

        <div className="p-8">
          {/* Reflection Form */}
          <div className="mb-8">
            <h2 className="text-2xl text-gray-900 mb-6">What did you learn?</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-gray-900 mb-3">
                  How successful was this experiment?
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      className="text-gray-300 hover:text-yellow-500 transition-colors"
                    >
                      <Star
                        className={`w-12 h-12 ${star <= rating ? 'fill-yellow-500 text-yellow-500' : ''}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-900 mb-2">
                  What worked well?
                </label>
                <Textarea
                  value={whatWorked}
                  onChange={(e) => setWhatWorked(e.target.value)}
                  className="w-full min-h-24 rounded-md bg-gray-50"
                  placeholder="Share what went well during this experiment..."
                />
              </div>

              <div>
                <label className="block text-gray-900 mb-2">
                  What didn't work?
                </label>
                <Textarea
                  value={whatDidnt}
                  onChange={(e) => setWhatDidnt(e.target.value)}
                  className="w-full min-h-24 rounded-md bg-gray-50"
                  placeholder="Share what challenges you faced..."
                />
              </div>

              <div>
                <label className="block text-gray-900 mb-3">
                  What's next?
                </label>
                <RadioGroup value={nextStep} onValueChange={setNextStep}>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <RadioGroupItem value="continue" id="continue" />
                      <Label htmlFor="continue" className="cursor-pointer flex-1">
                        Continue building - this is working!
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <RadioGroupItem value="pivot" id="pivot" />
                      <Label htmlFor="pivot" className="cursor-pointer flex-1">
                        Pivot the idea based on learnings
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <RadioGroupItem value="kill" id="kill" />
                      <Label htmlFor="kill" className="cursor-pointer flex-1">
                        Kill it - learned it won't work
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <RadioGroupItem value="more-time" id="more-time" />
                      <Label htmlFor="more-time" className="cursor-pointer flex-1">
                        Need more time to decide
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>

          {/* Stats Summary */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 mb-8 border border-purple-200">
            <h3 className="text-lg text-gray-900 mb-4">Experiment Summary</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <span className="text-2xl text-green-600">5</span>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-sm text-gray-600">Tasks completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-gray-900 mb-1">12 hrs</div>
                <div className="text-sm text-gray-600">Time invested</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-gray-900 mb-1">3</div>
                <div className="text-sm text-gray-600">Key learnings</div>
              </div>
            </div>
          </div>

          {/* Badge Earned */}
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 mb-8 border border-yellow-200 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg text-gray-900 mb-1">Badge Earned!</h3>
            <p className="text-gray-600">Experiment Completer - 5 Experiments</p>
          </div>

          {/* Next Steps */}
          <div className="space-y-3">
            {nextStep === "continue" && (
              <Button
                onClick={() => onNavigate('experiment-setup')}
                className="w-full bg-green-600 hover:bg-green-700 text-white rounded-md py-6"
              >
                Create Next Experiment
              </Button>
            )}
            {nextStep === "kill" && (
              <Button
                onClick={() => onNavigate('graveyard')}
                className="w-full bg-red-600 hover:bg-red-700 text-white rounded-md py-6"
              >
                Add to Graveyard and Learn
              </Button>
            )}
            {nextStep === "more-time" && (
              <Button
                onClick={() => onNavigate('experiment-setup')}
                className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-md py-6"
              >
                Extend Experiment
              </Button>
            )}
            <Button
              onClick={() => onNavigate('add-idea')}
              variant="outline"
              className="w-full rounded-md py-6"
            >
              Start New Idea
            </Button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-full text-gray-600 hover:text-gray-900 py-3"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
