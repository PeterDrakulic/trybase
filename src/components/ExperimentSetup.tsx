import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { Rocket, Plus, X, Calendar } from "lucide-react";
import { useState } from "react";

interface ExperimentSetupProps {
  onNavigate: (page: string) => void;
}

export function ExperimentSetup({ onNavigate }: ExperimentSetupProps) {
  const [goal, setGoal] = useState("");
  const [tasks, setTasks] = useState(["", "", ""]);
  const [reminders, setReminders] = useState(true);
  const [committed, setCommitted] = useState(false);

  const addTask = () => {
    if (tasks.length < 5) {
      setTasks([...tasks, ""]);
    }
  };

  const removeTask = (index: number) => {
    if (tasks.length > 1) {
      setTasks(tasks.filter((_, i) => i !== index));
    }
  };

  const updateTask = (index: number, value: string) => {
    const newTasks = [...tasks];
    newTasks[index] = value;
    setTasks(newTasks);
  };

  const handleStart = () => {
    if (committed && goal.trim() && tasks.some(t => t.trim())) {
      onNavigate('experiment-detail');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Rocket className="w-8 h-8 text-[#8B5CF6]" />
          </div>
          <h1 className="text-3xl text-gray-900 mb-2">Let's set up your 2-week experiment</h1>
          <p className="text-gray-600">Keep it small and realistic</p>
        </div>

        <div className="space-y-6">
          {/* Experiment Goal */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <Label className="text-gray-900 mb-2 block">
              What will you accomplish in 2 weeks?
            </Label>
            <div className="mb-4 p-4 bg-purple-50 rounded-lg border border-purple-100">
              <p className="text-sm text-gray-700 mb-2">Examples:</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Build a landing page</li>
                <li>• Interview 10 potential users</li>
                <li>• Create MVP prototype</li>
              </ul>
            </div>
            <Textarea
              placeholder="Your specific goal for this experiment..."
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full min-h-24 rounded-md bg-gray-50 resize-none"
            />
          </div>

          {/* Simple Tasks */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <Label className="text-gray-900 mb-4 block">
              Break it into 3-5 tasks
            </Label>
            <div className="space-y-3 mb-4">
              {tasks.map((task, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    type="text"
                    placeholder={`Task ${index + 1}`}
                    value={task}
                    onChange={(e) => updateTask(index, e.target.value)}
                    className="flex-1 rounded-md bg-gray-50"
                  />
                  {tasks.length > 1 && (
                    <button
                      onClick={() => removeTask(index)}
                      className="text-gray-400 hover:text-red-600"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {tasks.length < 5 && (
              <Button
                onClick={addTask}
                variant="outline"
                className="w-full rounded-md border-dashed"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            )}
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-200">
              <Checkbox
                id="reminders"
                checked={reminders}
                onCheckedChange={(checked) => setReminders(checked as boolean)}
              />
              <Label htmlFor="reminders" className="cursor-pointer">
                Send me reminders
              </Label>
            </div>
          </div>

          {/* Check-in Schedule */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <Label className="text-gray-900 mb-4 block">
              Check-in Schedule
            </Label>
            <div className="grid grid-cols-7 gap-2 mb-4">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((day) => (
                <div
                  key={day}
                  className={`aspect-square rounded-lg flex items-center justify-center text-sm ${
                    day === 3 || day === 7 || day === 14
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>
            <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg border border-purple-100">
              <Calendar className="w-5 h-5 text-[#8B5CF6] mt-0.5 flex-shrink-0" />
              <div className="text-sm text-gray-700">
                We'll ask how it's going on <strong>Days 3, 7, and 14</strong>. You'll receive email notifications.
              </div>
            </div>
          </div>

          {/* Commitment */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border-2 border-purple-200">
            <div className="flex items-start gap-3">
              <Checkbox
                id="commitment"
                checked={committed}
                onCheckedChange={(checked) => setCommitted(checked as boolean)}
                className="mt-1"
              />
              <Label htmlFor="commitment" className="cursor-pointer flex-1">
                <span className="text-gray-900 block mb-2">
                  I commit to trying this for 2 weeks before deciding
                </span>
                <span className="text-sm text-gray-600 italic">
                  You can extend, but not quit early without reflection
                </span>
              </Label>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={() => onNavigate('validation-results')}
              className="text-gray-500 hover:text-gray-700"
            >
              Edit Idea
            </button>
            <Button
              onClick={handleStart}
              className="bg-green-600 hover:bg-green-700 text-white rounded-md px-8 py-6"
              disabled={!committed || !goal.trim() || !tasks.some(t => t.trim())}
            >
              Start Experiment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label({ children, htmlFor, className, ...props }: any) {
  return (
    <label htmlFor={htmlFor} className={className} {...props}>
      {children}
    </label>
  );
}
