import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Search, ArrowLeft } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useState } from "react";

interface IdeaGraveyardProps {
  onNavigate: (page: string) => void;
}

const reasonData = [
  { reason: 'Too competitive', count: 4 },
  { reason: 'Not profitable', count: 2 },
  { reason: 'Too complex', count: 1 },
];

export function IdeaGraveyard({ onNavigate }: IdeaGraveyardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [filterReason, setFilterReason] = useState("all");

  const killedIdeas = [
    {
      title: "Fitness Tracker App",
      category: "Mobile App",
      reason: "Too competitive",
      date: "Oct 29, 2025",
      insights: 2,
      description: "Market too saturated with established players"
    },
    {
      title: "AI Recipe Generator",
      category: "Web App",
      reason: "Too competitive",
      date: "Oct 20, 2025",
      insights: 3,
      description: "Similar tools already exist with better features"
    },
    {
      title: "Newsletter Analytics",
      category: "SaaS",
      reason: "Not profitable",
      date: "Oct 15, 2025",
      insights: 1,
      description: "Market size too small for sustainable business"
    },
    {
      title: "Smart Home Hub",
      category: "Hardware",
      reason: "Too complex",
      date: "Oct 10, 2025",
      insights: 2,
      description: "Hardware development beyond current resources"
    },
    {
      title: "Social Music App",
      category: "Mobile App",
      reason: "Too competitive",
      date: "Oct 5, 2025",
      insights: 1,
      description: "Spotify and Apple Music dominate the space"
    },
    {
      title: "Freelance Job Board",
      category: "Web App",
      reason: "Not profitable",
      date: "Sep 28, 2025",
      insights: 2,
      description: "User acquisition costs too high"
    },
    {
      title: "Crypto Portfolio Tracker",
      category: "Web App",
      reason: "Too competitive",
      date: "Sep 20, 2025",
      insights: 1,
      description: "Too many existing solutions"
    },
  ];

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
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl text-gray-900 mb-2">Your Idea Graveyard</h1>
              <p className="text-gray-600">These aren't failures - they're lessons learned</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl text-gray-900 mb-1">7</div>
              <div className="text-sm text-gray-600">ideas killed</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl text-gray-900 mb-1">23</div>
              <div className="text-sm text-gray-600">insights gained</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-2xl text-[#8B5CF6] mb-1">58%</div>
              <div className="text-sm text-gray-600">learning rate</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Filter Bar */}
            <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search killed ideas..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 rounded-md bg-gray-50"
                  />
                </div>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="rounded-md bg-gray-50">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="date">Date killed</SelectItem>
                    <SelectItem value="category">Category</SelectItem>
                    <SelectItem value="reason">Reason</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterReason} onValueChange={setFilterReason}>
                  <SelectTrigger className="rounded-md bg-gray-50">
                    <SelectValue placeholder="Filter by reason" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All reasons</SelectItem>
                    <SelectItem value="competitive">Too competitive</SelectItem>
                    <SelectItem value="profitable">Not profitable</SelectItem>
                    <SelectItem value="complex">Too complex</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Idea Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {killedIdeas.map((idea, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg p-5 border border-gray-200 hover:border-purple-300 transition-colors cursor-pointer group"
                >
                  {/* Tombstone Icon */}
                  <div className="w-12 h-12 bg-gray-100 rounded-lg mb-4 flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                    <span className="text-2xl">🪦</span>
                  </div>
                  
                  <div className="mb-3">
                    <h3 className="text-lg text-gray-900 mb-1">{idea.title}</h3>
                    <Badge variant="outline" className="text-xs">
                      {idea.category}
                    </Badge>
                  </div>

                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {idea.description}
                  </p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Reason:</span>
                      <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 text-xs">
                        {idea.reason}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Killed:</span>
                      <span className="text-gray-700">{idea.date}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Insights:</span>
                      <span className="text-[#8B5CF6]">{idea.insights} learnings</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full mt-4 rounded-md text-sm"
                  >
                    View Details
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Insight Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 border border-gray-200 sticky top-6">
              <h2 className="text-xl text-gray-900 mb-4">What You've Learned</h2>
              
              <div className="mb-6">
                <h3 className="text-sm text-gray-600 mb-3">Top reasons for killing</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={reasonData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis type="category" dataKey="reason" width={100} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#8B5CF6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <p className="text-sm text-gray-900 mb-2">
                  <strong>Pattern Alert:</strong>
                </p>
                <p className="text-sm text-gray-700">
                  You tend to overestimate competition. Consider testing before killing.
                </p>
                <Button
                  onClick={() => onNavigate('patterns')}
                  className="w-full mt-3 bg-orange-600 hover:bg-orange-700 text-white rounded-md text-sm"
                >
                  View All Patterns
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <Button
                  onClick={() => onNavigate('add-idea')}
                  className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-md"
                >
                  Add New Idea
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
