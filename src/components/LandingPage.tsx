import { Button } from "./ui/button";
import { Rocket, Search, CheckCircle, Calendar, Menu } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rocket className="w-6 h-6 text-[#8B5CF6]" />
            <span className="font-bold text-xl text-gray-900">Trybase</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-gray-600 hover:text-gray-900">How it Works</a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</a>
            <Button onClick={() => onNavigate('signup')} className="bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-md">
              Sign Up
            </Button>
          </div>
          <button className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-24">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl text-gray-900 mb-6">
            Stop Overthinking. Start Trying.
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Break free from idea paralysis. Validate quickly, act confidently, learn constantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              onClick={() => onNavigate('signup')}
              className="bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-md text-lg px-8 py-6"
            >
              Start for Free
            </Button>
            <Button 
              variant="outline" 
              className="rounded-md text-lg px-8 py-6 border-2"
              onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            >
              See How it Works
            </Button>
          </div>

          {/* Visual Illustration */}
          <div className="flex items-center justify-center gap-8 mb-16">
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-20 rounded-full bg-yellow-100 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-yellow-400"></div>
              </div>
              <span className="text-sm text-gray-500">Idea</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center">
                <span className="text-3xl">?</span>
              </div>
              <span className="text-sm text-gray-500">Validate</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                <Rocket className="w-10 h-10 text-green-600" />
              </div>
              <span className="text-sm text-gray-500">Launch</span>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="bg-gray-50 py-8 -mx-6">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl text-gray-900 mb-1">127</div>
                <div className="text-gray-600">Experiments Running</div>
              </div>
              <div>
                <div className="text-3xl text-gray-900 mb-1">892</div>
                <div className="text-gray-600">Ideas Validated</div>
              </div>
              <div>
                <div className="text-3xl text-gray-900 mb-1">73%</div>
                <div className="text-gray-600">Take Action</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="px-6 py-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl text-center text-gray-900 mb-16">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Column 1 */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-purple-100 rounded-xl flex items-center justify-center">
                <Search className="w-8 h-8 text-[#8B5CF6]" />
              </div>
              <h3 className="text-xl text-gray-900 mb-4">Validate in 5 Minutes</h3>
              <p className="text-gray-600">
                Get instant market research, competition analysis, and uniqueness scoring
              </p>
            </div>

            {/* Column 2 */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-orange-100 rounded-xl flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-[#F59E0B] border-r-transparent rounded-full"></div>
              </div>
              <h3 className="text-xl text-gray-900 mb-4">Check Your Biases</h3>
              <p className="text-gray-600">
                We track your patterns and call out when fear is blocking action
              </p>
            </div>

            {/* Column 3 */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-8 h-8 text-[#10B981]" />
              </div>
              <h3 className="text-xl text-gray-900 mb-4">Try or Kill</h3>
              <p className="text-gray-600">
                Commit to 2-week experiments or explicitly kill ideas. No limbo allowed.
              </p>
            </div>
          </div>

          {/* Mockup Image */}
          <div className="mt-16 rounded-lg overflow-hidden shadow-2xl border border-gray-200">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBhcHBsaWNhdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NjE4ODkwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Dashboard interface mockup"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 bg-gradient-to-br from-purple-600 to-purple-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl text-white mb-6">Ready to break free from analysis paralysis?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Join hundreds of makers who are shipping faster and learning more.
          </p>
          <Button 
            onClick={() => onNavigate('signup')}
            className="bg-white text-purple-600 hover:bg-gray-100 rounded-md text-lg px-8 py-6"
          >
            Start Your First Experiment
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto text-center text-gray-600">
          <p>&copy; 2025 Trybase. Stop overthinking. Start trying.</p>
        </div>
      </footer>
    </div>
  );
}
