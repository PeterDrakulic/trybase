import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { AlertTriangle, Info, ArrowLeft, TrendingUp } from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

interface MyPatternsProps {
  onNavigate: (page: string) => void;
}

const tryVsKillData = [
  { name: 'Tried', value: 5, color: '#10B981' },
  { name: 'Killed', value: 7, color: '#EF4444' },
];

const killReasonsData = [
  { reason: 'Too competitive', count: 4 },
  { reason: 'Not profitable', count: 2 },
  { reason: 'Too complex', count: 1 },
];

const monthlyData = [
  { month: 'Jul', tried: 1, killed: 2 },
  { month: 'Aug', tried: 2, killed: 1 },
  { month: 'Sep', tried: 1, killed: 3 },
  { month: 'Oct', tried: 1, killed: 1 },
];

export function MyPatterns({ onNavigate }: MyPatternsProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <h1 className="text-3xl text-gray-900 mb-2">Your Idea Patterns</h1>
          <p className="text-gray-600">Understanding how you think helps you take action</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Key Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Pattern 1 */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-orange-700" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg text-gray-900 mb-2">Competitive Overestimation</h3>
                <p className="text-gray-700 mb-4">
                  You kill <strong>75%</strong> of ideas for "too competitive" but only research <strong>10%</strong> of them
                </p>
                <Button
                  onClick={() => onNavigate('add-idea')}
                  className="bg-orange-600 hover:bg-orange-700 text-white rounded-md"
                >
                  Break This Pattern
                </Button>
              </div>
            </div>
          </div>

          {/* Pattern 2 */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                <Info className="w-6 h-6 text-blue-700" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg text-gray-900 mb-2">High Completion Rate</h3>
                <p className="text-gray-700 mb-4">
                  Your tried ideas have <strong>60%</strong> completion rate - higher than average!
                </p>
                <Button
                  variant="outline"
                  className="border-blue-600 text-blue-700 hover:bg-blue-50 rounded-md"
                >
                  See What Works
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Try vs Kill Chart */}
          <Card className="p-6 border border-gray-200">
            <h2 className="text-xl text-gray-900 mb-6">Try vs Kill</h2>
            <div className="flex items-center justify-center mb-6">
              <div className="w-64 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={tryVsKillData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {tryVsKillData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-green-600"></div>
                <span className="text-sm text-gray-700">Tried: 5</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-red-600"></div>
                <span className="text-sm text-gray-700">Killed: 7</span>
              </div>
            </div>
          </Card>

          {/* Kill Reasons Chart */}
          <Card className="p-6 border border-gray-200">
            <h2 className="text-xl text-gray-900 mb-6">Kill Reasons</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={killReasonsData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="category" dataKey="reason" tick={{ fontSize: 12 }} />
                  <YAxis type="number" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Monthly Timeline */}
        <Card className="p-6 border border-gray-200 mb-8">
          <h2 className="text-xl text-gray-900 mb-6">Monthly Breakdown</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="tried" stroke="#10B981" strokeWidth={2} name="Tried" />
                <Line type="monotone" dataKey="killed" stroke="#EF4444" strokeWidth={2} name="Killed" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Success Metrics */}
        <div className="mb-8">
          <h2 className="text-2xl text-gray-900 mb-6">Success Metrics</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 border border-gray-200 text-center">
              <div className="text-4xl text-green-600 mb-2">60%</div>
              <div className="text-sm text-gray-600">Completion Rate</div>
              <div className="mt-2 text-xs text-gray-500">Above average</div>
            </Card>

            <Card className="p-6 border border-gray-200 text-center">
              <div className="text-4xl text-gray-900 mb-2">16</div>
              <div className="text-sm text-gray-600">Avg. Experiment Length</div>
              <div className="mt-2 text-xs text-gray-500">days</div>
            </Card>

            <Card className="p-6 border border-gray-200 text-center">
              <div className="text-4xl text-gray-900 mb-2">12</div>
              <div className="text-sm text-gray-600">Ideas Validated</div>
              <div className="mt-2 text-xs text-gray-500">Total processed</div>
            </Card>

            <Card className="p-6 border border-gray-200 text-center">
              <div className="text-4xl text-purple-600 mb-2">8m</div>
              <div className="text-sm text-gray-600">Fastest Decision</div>
              <div className="mt-2 text-xs text-gray-500">minutes</div>
            </Card>
          </div>
        </div>

        {/* Recommendations */}
        <div>
          <h2 className="text-2xl text-gray-900 mb-6">Suggested Exercises</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 border border-gray-200 hover:border-purple-300 transition-colors">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-[#8B5CF6]" />
              </div>
              <h3 className="text-lg text-gray-900 mb-2">Test a "Too Competitive" Idea</h3>
              <p className="text-sm text-gray-600 mb-4">
                Pick one idea you killed for competition and run a 1-week test
              </p>
              <Button
                onClick={() => onNavigate('add-idea')}
                variant="outline"
                className="w-full rounded-md"
              >
                Try This
              </Button>
            </Card>

            <Card className="p-6 border border-gray-200 hover:border-purple-300 transition-colors">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⏱️</span>
              </div>
              <h3 className="text-lg text-gray-900 mb-2">5-Minute Decision Timer</h3>
              <p className="text-sm text-gray-600 mb-4">
                Force yourself to decide try/kill within 5 minutes
              </p>
              <Button
                onClick={() => onNavigate('add-idea')}
                variant="outline"
                className="w-full rounded-md"
              >
                Try This
              </Button>
            </Card>

            <Card className="p-6 border border-gray-200 hover:border-purple-300 transition-colors">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">😰</span>
              </div>
              <h3 className="text-lg text-gray-900 mb-2">Try Your Scariest Idea</h3>
              <p className="text-sm text-gray-600 mb-4">
                The one that makes you most uncomfortable might be the best
              </p>
              <Button
                onClick={() => onNavigate('add-idea')}
                variant="outline"
                className="w-full rounded-md"
              >
                Try This
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
