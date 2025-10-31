import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Calendar, ArrowLeft, Plus, Star } from "lucide-react";
import { useState } from "react";

interface ExperimentDetailProps {
  onNavigate: (page: string) => void;
}

export function ExperimentDetail({ onNavigate }: ExperimentDetailProps) {
  const [newEntry, setNewEntry] = useState({ what: "", learned: "" });
  const [showCheckIn, setShowCheckIn] = useState(true);
  const [checkInRating, setCheckInRating] = useState(0);
  const [checkInWorking, setCheckInWorking] = useState("");
  const [checkInChallenging, setCheckInChallenging] = useState("");

  const tasks = {
    todo: [
      { id: 1, title: "Create wireframes", notes: "" },
      { id: 2, title: "Set up landing page", notes: "" }
    ],
    inProgress: [
      { id: 3, title: "Interview potential users", notes: "Scheduled 3 interviews" }
    ],
    done: [
      { id: 4, title: "Research competitors", notes: "" },
      { id: 5, title: "Define MVP features", notes: "" },
      { id: 6, title: "Write value proposition", notes: "" }
    ]
  };

  const progressEntries = [
    {
      date: "Oct 30, 2025 • 2:30 PM",
      what: "Interviewed 2 potential users about their recipe frustrations",
      learned: "Both mentioned wanting better meal planning integration. This is a key differentiator."
    },
    {
      date: "Oct 28, 2025 • 10:15 AM",
      what: "Completed competitive analysis of top 5 platforms",
      learned: "Most focus on quantity, not quality. Opportunity for curated, tested recipes."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-3xl text-gray-900 mb-2">Landing page for recipe app</h1>
              <div className="flex items-center gap-3">
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">On track</Badge>
                <span className="text-gray-600">Day 7 of 14</span>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <Progress value={50} className="h-3" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Check-in Alert */}
            {showCheckIn && (
              <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl text-gray-900">Day 7 Check-in Due</h2>
                  <button
                    onClick={() => setShowCheckIn(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-900 mb-2">How's it going?</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setCheckInRating(star)}
                          className="text-gray-300 hover:text-yellow-500"
                        >
                          <Star
                            className={`w-8 h-8 ${star <= checkInRating ? 'fill-yellow-500 text-yellow-500' : ''}`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-900 mb-2">What's working?</label>
                    <Textarea
                      value={checkInWorking}
                      onChange={(e) => setCheckInWorking(e.target.value)}
                      className="w-full min-h-20 rounded-md bg-white"
                      placeholder="Share what's going well..."
                    />
                  </div>
                  <div>
                    <label className="block text-gray-900 mb-2">What's challenging?</label>
                    <Textarea
                      value={checkInChallenging}
                      onChange={(e) => setCheckInChallenging(e.target.value)}
                      className="w-full min-h-20 rounded-md bg-white"
                      placeholder="Share your challenges..."
                    />
                  </div>
                  <Button className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-md">
                    Submit Check-in
                  </Button>
                </div>
              </div>
            )}

            {/* Task List */}
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <h2 className="text-2xl text-gray-900 mb-6">Tasks</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* To Do */}
                <div>
                  <h3 className="text-sm text-gray-600 mb-3">To Do</h3>
                  <div className="space-y-2">
                    {tasks.todo.map((task) => (
                      <Card key={task.id} className="p-3 border border-gray-200">
                        <div className="flex items-start gap-2">
                          <Checkbox className="mt-1" />
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{task.title}</p>
                            {task.notes && <p className="text-xs text-gray-500 mt-1">{task.notes}</p>}
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* In Progress */}
                <div>
                  <h3 className="text-sm text-gray-600 mb-3">In Progress</h3>
                  <div className="space-y-2">
                    {tasks.inProgress.map((task) => (
                      <Card key={task.id} className="p-3 border border-purple-200 bg-purple-50">
                        <div className="flex items-start gap-2">
                          <Checkbox className="mt-1" />
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{task.title}</p>
                            {task.notes && <p className="text-xs text-gray-500 mt-1">{task.notes}</p>}
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Done */}
                <div>
                  <h3 className="text-sm text-gray-600 mb-3">Done</h3>
                  <div className="space-y-2">
                    {tasks.done.map((task) => (
                      <Card key={task.id} className="p-3 border border-green-200 bg-green-50">
                        <div className="flex items-start gap-2">
                          <Checkbox checked className="mt-1" />
                          <div className="flex-1">
                            <p className="text-sm text-gray-900 line-through">{task.title}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Log */}
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <h2 className="text-2xl text-gray-900 mb-6">Your Progress</h2>

              {/* Add Entry Form */}
              <div className="mb-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-gray-900 mb-1">What did you do today?</label>
                    <Textarea
                      value={newEntry.what}
                      onChange={(e) => setNewEntry({ ...newEntry, what: e.target.value })}
                      className="w-full min-h-16 rounded-md bg-white text-sm"
                      placeholder="Describe what you accomplished..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-900 mb-1">What did you learn?</label>
                    <Textarea
                      value={newEntry.learned}
                      onChange={(e) => setNewEntry({ ...newEntry, learned: e.target.value })}
                      className="w-full min-h-16 rounded-md bg-white text-sm"
                      placeholder="Share your insights..."
                    />
                  </div>
                  <Button className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-md">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Entry
                  </Button>
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-4">
                {progressEntries.map((entry, idx) => (
                  <div key={idx} className="border-l-4 border-purple-200 pl-4">
                    <p className="text-sm text-gray-500 mb-2">{entry.date}</p>
                    <p className="text-gray-900 mb-2"><strong>What:</strong> {entry.what}</p>
                    <p className="text-gray-700"><strong>Learned:</strong> {entry.learned}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-lg p-6 border border-gray-200 sticky top-6">
              <h3 className="text-lg text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-2xl text-gray-900 mb-1">9 days</div>
                  <div className="text-sm text-gray-600">remaining</div>
                </div>
                <div>
                  <div className="text-2xl text-gray-900 mb-1">3 of 5</div>
                  <div className="text-sm text-gray-600">tasks completed</div>
                </div>
                <div>
                  <div className="text-2xl text-gray-900 mb-1">2 of 3</div>
                  <div className="text-sm text-gray-600">check-ins done</div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <button className="text-sm text-[#8B5CF6] hover:text-[#7C3AED] mb-3 block">
                  View Full Report
                </button>
              </div>

              <div className="space-y-2 mt-6">
                <Button
                  variant="outline"
                  className="w-full rounded-md"
                >
                  Extend Experiment
                </Button>
                <Button
                  onClick={() => onNavigate('experiment-complete')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white rounded-md"
                >
                  Complete Early
                </Button>
                <button className="w-full text-sm text-red-600 hover:text-red-700 py-2">
                  Abandon & Reflect
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
