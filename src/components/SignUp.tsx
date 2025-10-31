import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Rocket } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface SignUpProps {
  onNavigate: (page: string) => void;
}

export function SignUp({ onNavigate }: SignUpProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password && agreed) {
      onNavigate('onboarding-1');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Purple Gradient */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-600 to-purple-800 p-12 flex-col justify-between">
        <div className="flex items-center gap-2 text-white">
          <Rocket className="w-8 h-8" />
          <span className="text-2xl">Trybase</span>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1624715147829-26ef9dc54ac6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBjbGltYmluZyUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzYxOTMzMzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Person climbing"
            className="rounded-2xl max-w-md w-full shadow-2xl"
          />
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
          <p className="text-white text-lg italic mb-2">
            "I killed 20 ideas before trying one. Now I've launched 3 projects."
          </p>
          <p className="text-purple-200">- Real User</p>
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="w-full lg:w-1/2 bg-white flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <Rocket className="w-8 h-8 text-[#8B5CF6]" />
            <span className="text-2xl text-gray-900">Trybase</span>
          </div>

          <h1 className="text-3xl text-gray-900 mb-2">Start Breaking Free</h1>
          <p className="text-gray-600 mb-8">Create your account and overcome idea paralysis</p>

          <form onSubmit={handleSignUp} className="space-y-6">
            {/* Social Sign Up */}
            <Button 
              type="button"
              variant="outline" 
              className="w-full rounded-md py-6 border-2"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-4 bg-white text-gray-500">or</span>
              </div>
            </div>

            {/* Email Sign Up Form */}
            <div className="space-y-4">
              <div>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md py-6 bg-gray-50"
                  required
                />
              </div>
              <div>
                <Input
                  type="password"
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md py-6 bg-gray-50"
                  required
                />
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="terms"
                  checked={agreed}
                  onCheckedChange={(checked) => setAgreed(checked as boolean)}
                  className="mt-1"
                />
                <label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer">
                  I agree to Terms & Privacy Policy
                </label>
              </div>
            </div>

            <Button 
              type="submit"
              className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-md py-6"
              disabled={!agreed}
            >
              Create Account
            </Button>
          </form>

          <p className="mt-6 text-center text-gray-600">
            Already have an account?{" "}
            <button 
              onClick={() => onNavigate('landing')}
              className="text-[#8B5CF6] hover:text-[#7C3AED]"
            >
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
