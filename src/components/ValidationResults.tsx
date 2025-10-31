import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { CheckCircle, AlertTriangle, Lightbulb, ExternalLink, ChevronDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { useState } from "react";

interface ValidationResultsProps {
  onNavigate: (page: string) => void;
}

const searchData = [
  { month: 'Jan', searches: 42000 },
  { month: 'Feb', searches: 45000 },
  { month: 'Mar', searches: 48000 },
  { month: 'Apr', searches: 50000 },
  { month: 'May', searches: 52000 },
  { month: 'Jun', searches: 55000 },
];

export function ValidationResults({ onNavigate }: ValidationResultsProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>("working");

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-purple-600 to-purple-800 px-6 py-12">
        <div className="max-w-6xl mx-auto text-white">
          <h1 className="text-4xl mb-2">Recipe Sharing Platform</h1>
          <p className="text-purple-200 mb-4">Validated on October 31, 2025</p>
          <Badge className="bg-white/20 text-white hover:bg-white/20">Validation Complete</Badge>
        </div>
      </div>

      {/* Score Cards - Overlapping */}
      <div className="max-w-6xl mx-auto px-6 -mt-12 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Uniqueness Score */}
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-lg">
            <div className="text-sm text-gray-600 mb-2">Uniqueness</div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-5xl text-yellow-600">6</span>
              <span className="text-2xl text-gray-600">/10</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-yellow-500 h-3 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>

          {/* Market Size Score */}
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-lg">
            <div className="text-sm text-gray-600 mb-2">Market Size</div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-5xl text-green-600">9</span>
              <span className="text-2xl text-gray-600">/10</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-green-600 h-3 rounded-full" style={{ width: '90%' }}></div>
            </div>
          </div>

          {/* Competition Score */}
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-lg">
            <div className="text-sm text-gray-600 mb-2">Competition</div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-5xl text-orange-600">8</span>
              <span className="text-2xl text-gray-600">/10</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-orange-600 h-3 rounded-full" style={{ width: '80%' }}></div>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
          <p className="text-purple-900">
            <strong>Overall:</strong> Strong Market, High Competition - Differentiation is Key
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 pb-32">
        {/* Similar Solutions */}
        <div className="mb-8">
          <h2 className="text-2xl text-gray-900 mb-4">We found 8 similar solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Tasty", desc: "Video recipe platform", type: "Direct competitor" },
              { name: "Yummly", desc: "Personalized recipe finder", type: "Direct competitor" },
              { name: "Cookpad", desc: "Community recipe sharing", type: "Direct competitor" },
              { name: "AllRecipes", desc: "Recipe database & community", type: "Related" },
              { name: "Food Network", desc: "Celebrity chef recipes", type: "Related" },
              { name: "NYT Cooking", desc: "Premium recipe subscription", type: "Related" },
              { name: "Epicurious", desc: "Curated recipe collection", type: "Related" },
              { name: "Serious Eats", desc: "Recipe science & techniques", type: "Related" },
            ].map((tool, idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 border border-gray-200 hover:border-purple-300 transition-colors">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg mb-3 flex items-center justify-center">
                  <span className="text-xl">{tool.name[0]}</span>
                </div>
                <h3 className="text-gray-900 mb-1">{tool.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{tool.desc}</p>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    {tool.type}
                  </Badge>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Insights */}
        <div className="bg-white rounded-lg p-6 border border-gray-200 mb-8">
          <h2 className="text-2xl text-gray-900 mb-6">Market Insights</h2>
          
          <div className="h-64 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={searchData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <RechartsTooltip />
                <Bar dataKey="searches" fill="#8B5CF6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <div className="text-3xl text-gray-900 mb-1">~50K</div>
              <div className="text-sm text-gray-600">monthly searches</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-green-600 mb-1">+15%</div>
              <div className="text-sm text-gray-600">Growing YoY</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-900 mb-1">US, UK, CA</div>
              <div className="text-sm text-gray-600">Top regions</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {["meal planning", "dietary restrictions", "quick recipes", "healthy eating", "cooking videos", "ingredient substitutions"].map((topic, idx) => (
              <Badge key={idx} variant="secondary" className="bg-purple-100 text-purple-700">
                {topic}
              </Badge>
            ))}
          </div>
        </div>

        {/* Key Findings */}
        <div className="space-y-4 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection("working")}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-lg text-gray-900">What's working well</span>
              </div>
              <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${expandedSection === "working" ? "rotate-180" : ""}`} />
            </button>
            {expandedSection === "working" && (
              <div className="px-4 pb-4 border-t border-gray-200 pt-4">
                <ul className="space-y-2 text-gray-700">
                  <li>• Growing market with steady search volume increase</li>
                  <li>• Multiple successful competitors validate market demand</li>
                  <li>• Strong interest in niche categories (dietary restrictions, quick recipes)</li>
                  <li>• Video content and personalization are trending features</li>
                </ul>
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection("challenges")}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <span className="text-lg text-gray-900">Potential challenges</span>
              </div>
              <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${expandedSection === "challenges" ? "rotate-180" : ""}`} />
            </button>
            {expandedSection === "challenges" && (
              <div className="px-4 pb-4 border-t border-gray-200 pt-4">
                <ul className="space-y-2 text-gray-700">
                  <li>• Highly competitive space with established players</li>
                  <li>• User acquisition costs may be high</li>
                  <li>• Content moderation and quality control needed</li>
                  <li>• Monetization can be challenging without critical mass</li>
                </ul>
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection("opportunities")}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Lightbulb className="w-5 h-5 text-[#8B5CF6]" />
                <span className="text-lg text-gray-900">Opportunities we spotted</span>
              </div>
              <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${expandedSection === "opportunities" ? "rotate-180" : ""}`} />
            </button>
            {expandedSection === "opportunities" && (
              <div className="px-4 pb-4 border-t border-gray-200 pt-4">
                <ul className="space-y-2 text-gray-700">
                  <li>• Focus on a specific niche (e.g., budget-friendly meals, 15-minute recipes)</li>
                  <li>• Build community features that competitors lack</li>
                  <li>• Leverage AI for personalized meal planning</li>
                  <li>• Partner with grocery delivery services</li>
                  <li>• Create unique value through expert validation or nutrition tracking</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-4">
          <Button 
            onClick={() => onNavigate('experiment-setup')}
            className="bg-green-600 hover:bg-green-700 text-white rounded-md px-8 py-6"
          >
            Try for 2 Weeks
          </Button>
          <Button 
            onClick={() => onNavigate('bias-check')}
            variant="outline"
            className="border-red-500 text-red-600 hover:bg-red-50 rounded-md px-8 py-6"
          >
            Kill This Idea
          </Button>
        </div>
      </div>
    </div>
  );
}
