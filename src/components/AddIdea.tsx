import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { useState } from "react";

interface AddIdeaProps {
  onNavigate: (page: string) => void;
}

export function AddIdea({ onNavigate }: AddIdeaProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [concerns, setConcerns] = useState("");
  const [concernChecks, setConcernChecks] = useState({
    competitive: false,
    monetization: false,
    complex: false,
    unique: false,
    demand: false
  });

  const handleValidate = () => {
    if (title && description) {
      onNavigate('validation-results');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with sticky bottom bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <button 
              onClick={() => onNavigate('dashboard')}
              className="hover:text-gray-900"
            >
              Dashboard
            </button>
            <span>/</span>
            <span className="text-gray-900">Add New Idea</span>
          </div>
          <h1 className="text-3xl text-gray-900">What's your new idea?</h1>
        </div>
      </div>

      <div className="p-6 max-w-4xl mx-auto space-y-6 pb-32">
        {/* Section 1: Basic Info */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h2 className="text-xl text-gray-900 mb-6">Basic Info</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-gray-900 mb-2">
                Idea Title
              </label>
              <Input
                type="text"
                placeholder="My awesome project..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-lg rounded-md bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-gray-900 mb-2">
                Category
              </label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-full rounded-md bg-gray-50">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="web-app">Web App</SelectItem>
                  <SelectItem value="mobile-app">Mobile App</SelectItem>
                  <SelectItem value="saas">SaaS</SelectItem>
                  <SelectItem value="content">Content</SelectItem>
                  <SelectItem value="hardware">Hardware</SelectItem>
                  <SelectItem value="service">Service</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-gray-900 mb-2">
                Description
              </label>
              <Textarea
                placeholder="What problem does this solve?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full min-h-32 rounded-md bg-gray-50 resize-none"
                maxLength={500}
              />
              <div className="text-right text-sm text-gray-500 mt-1">
                {description.length}/500
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Your Concerns */}
        <div className="bg-white rounded-lg p-6 border border-gray-200 border-l-4 border-l-orange-500">
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-xl text-gray-900">What's holding you back?</h2>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-5 h-5 text-gray-400" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-xs">We use this to understand your decision-making patterns and help you overcome biases.</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-gray-900 mb-2">
                Be honest - what worries you about this idea?
              </label>
              <Textarea
                placeholder="I'm concerned that..."
                value={concerns}
                onChange={(e) => setConcerns(e.target.value)}
                className="w-full min-h-24 rounded-md bg-orange-50 resize-none"
                maxLength={300}
              />
              <div className="text-right text-sm text-gray-500 mt-1">
                {concerns.length}/300
              </div>
            </div>

            <div>
              <p className="text-gray-900 mb-3">Quick concerns:</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="competitive"
                    checked={concernChecks.competitive}
                    onCheckedChange={(checked) => setConcernChecks(prev => ({ ...prev, competitive: checked as boolean }))}
                  />
                  <label htmlFor="competitive" className="text-gray-700 cursor-pointer">
                    Too competitive
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="monetization"
                    checked={concernChecks.monetization}
                    onCheckedChange={(checked) => setConcernChecks(prev => ({ ...prev, monetization: checked as boolean }))}
                  />
                  <label htmlFor="monetization" className="text-gray-700 cursor-pointer">
                    Not sure about monetization
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="complex"
                    checked={concernChecks.complex}
                    onCheckedChange={(checked) => setConcernChecks(prev => ({ ...prev, complex: checked as boolean }))}
                  />
                  <label htmlFor="complex" className="text-gray-700 cursor-pointer">
                    Too complex to build
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="unique"
                    checked={concernChecks.unique}
                    onCheckedChange={(checked) => setConcernChecks(prev => ({ ...prev, unique: checked as boolean }))}
                  />
                  <label htmlFor="unique" className="text-gray-700 cursor-pointer">
                    Not unique enough
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox 
                    id="demand"
                    checked={concernChecks.demand}
                    onCheckedChange={(checked) => setConcernChecks(prev => ({ ...prev, demand: checked as boolean }))}
                  />
                  <label htmlFor="demand" className="text-gray-700 cursor-pointer">
                    Might not have demand
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => onNavigate('dashboard')}
            className="text-gray-500 hover:text-gray-700"
          >
            Cancel
          </button>
          <Button 
            onClick={handleValidate}
            className="bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-md px-8"
            disabled={!title.trim() || !description.trim()}
          >
            Validate This Idea
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
