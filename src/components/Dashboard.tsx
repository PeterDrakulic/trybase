import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Rocket, Lightbulb, TrendingUp, Settings, Plus, Flame, AlertTriangle, CheckCircle, XCircle, Menu } from "lucide-react";
import { useState } from "react";

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-60 bg-white border-r border-gray-200 flex flex-col transition-transform`}>
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Rocket className="w-6 h-6 text-[#8B5CF6]" />
            <span className="text-xl text-gray-900">Trybase</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button 
            onClick={() => onNavigate('dashboard')}
            className="w-full flex items-center gap-3 px-4 py-3 bg-purple-50 text-[#8B5CF6] rounded-md"
          >
            <TrendingUp className="w-5 h-5" />
            <span>Dashboard</span>
          </button>
          <button 
            onClick={() => onNavigate('experiments')}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-md"
          >
            <Rocket className="w-5 h-5" />
            <span>Active Experiments</span>
            <Badge className="ml-auto bg-[#8B5CF6] text-white">2</Badge>
          </button>
          <button 
            onClick={() => onNavigate('graveyard')}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-md"
          >
            <XCircle className="w-5 h-5" />
            <span>Idea Graveyard</span>
          </button>
          <button 
            onClick={() => onNavigate('patterns')}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-md"
          >
            <Lightbulb className="w-5 h-5" />
            <span>My Patterns</span>
          </button>
          <button 
            onClick={() => onNavigate('add-idea')}
            className="w-full flex items-center gap-3 px-4 py-3 text-[#8B5CF6] hover:bg-purple-50 rounded-md border-2 border-dashed border-[#8B5CF6] mt-4"
          >
            <Plus className="w-5 h-5" />
            <span>Add New Idea</span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 px-4 py-3">
            <Avatar>
              <AvatarFallback className="bg-[#8B5CF6] text-white">JD</AvatarFallback>
            </Avatar>
            <span className="text-sm text-gray-900">John Doe</span>
            <button className="ml-auto text-gray-400 hover:text-gray-600">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Mobile Header */}
        <div className="lg:hidden sticky top-0 z-30 bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <Rocket className="w-6 h-6 text-[#8B5CF6]" />
            <span className="text-xl text-gray-900">Trybase</span>
          </div>
        </div>

        <div className="p-6 lg:p-8 max-w-7xl">
          <h1 className="text-3xl text-gray-900 mb-8">Dashboard</h1>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="text-sm text-gray-600 mb-2">Experiments Run</div>
              <div className="text-3xl text-gray-900 mb-1">5</div>
              <div className="text-sm text-green-600">+2 this month</div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="text-sm text-gray-600 mb-2">Ideas Validated</div>
              <div className="text-3xl text-gray-900 mb-1">12</div>
              <div className="text-sm text-gray-600">7 killed, 5 tried</div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="text-sm text-gray-600 mb-2">Learning Streak</div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl text-gray-900">14</span>
                <Flame className="w-6 h-6 text-orange-500" />
              </div>
              <div className="text-sm text-gray-600">days</div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="text-sm text-gray-600 mb-2">Success Rate</div>
              <div className="text-3xl text-gray-900 mb-1">40%</div>
              <div className="text-sm text-gray-600">2 completed experiments</div>
            </div>
          </div>

          {/* Active Experiments */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl text-gray-900">Your Active Experiments</h2>
              <Button 
                onClick={() => onNavigate('add-idea')}
                className="bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-md"
              >
                <Plus className="w-4 h-4 mr-2" />
                New
              </Button>
            </div>

            <div className="space-y-4">
              {/* Experiment Card 1 */}
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg text-gray-900 mb-2">Landing page for recipe app</h3>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">On track</Badge>
                    </div>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                    <span>Day 7 of 14</span>
                    <span>50%</span>
                  </div>
                  <Progress value={50} className="h-2" />
                </div>
                <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                  <span>3 tasks done</span>
                  <span>2 check-ins complete</span>
                </div>
                <div className="flex items-center gap-3">
                  <Button 
                    variant="outline" 
                    className="rounded-md"
                    onClick={() => onNavigate('experiment-detail')}
                  >
                    Log Progress
                  </Button>
                  <button 
                    onClick={() => onNavigate('experiment-detail')}
                    className="text-[#8B5CF6] hover:text-[#7C3AED]"
                  >
                    View Details
                  </button>
                </div>
              </div>

              {/* Experiment Card 2 */}
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg text-gray-900 mb-2">Newsletter tool MVP</h3>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">On track</Badge>
                    </div>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                    <span>Day 3 of 14</span>
                    <span>21%</span>
                  </div>
                  <Progress value={21} className="h-2" />
                </div>
                <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                  <span>1 task done</span>
                  <span>1 check-in complete</span>
                </div>
                <div className="flex items-center gap-3">
                  <Button 
                    variant="outline" 
                    className="rounded-md"
                    onClick={() => onNavigate('experiment-detail')}
                  >
                    Log Progress
                  </Button>
                  <button 
                    onClick={() => onNavigate('experiment-detail')}
                    className="text-[#8B5CF6] hover:text-[#7C3AED]"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Pattern Insight Banner */}
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-lg p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg text-gray-900 mb-2">Pattern Detected</h3>
                <p className="text-gray-700 mb-4">
                  You've killed 3 ideas for "too competitive" without testing. Want to break this pattern?
                </p>
                <Button 
                  onClick={() => onNavigate('patterns')}
                  variant="outline" 
                  className="border-orange-600 text-orange-700 hover:bg-orange-50 rounded-md"
                >
                  Show Me How
                </Button>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h2 className="text-2xl text-gray-900 mb-4">Recent Activity</h2>
            <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-200">
              <div className="p-4 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-gray-900">Completed Day 7 check-in for Recipe App</p>
                  <p className="text-sm text-gray-500 mt-1">2 hours ago</p>
                </div>
              </div>
              <div className="p-4 flex items-start gap-3">
                <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-gray-900">Killed idea: Fitness Tracker</p>
                  <p className="text-sm text-gray-500 mt-1">1 day ago</p>
                </div>
              </div>
              <div className="p-4 flex items-start gap-3">
                <Rocket className="w-5 h-5 text-[#8B5CF6] mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-gray-900">Started new experiment: Newsletter Tool</p>
                  <p className="text-sm text-gray-500 mt-1">3 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
