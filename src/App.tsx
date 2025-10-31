import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { SignUp } from "./components/SignUp";
import { OnboardingStep1 } from "./components/OnboardingStep1";
import { OnboardingStep2 } from "./components/OnboardingStep2";
import { OnboardingStep3 } from "./components/OnboardingStep3";
import { Dashboard } from "./components/Dashboard";
import { AddIdea } from "./components/AddIdea";
import { ValidationResults } from "./components/ValidationResults";
import { BiasCheck } from "./components/BiasCheck";
import { ExperimentSetup } from "./components/ExperimentSetup";
import { ExperimentDetail } from "./components/ExperimentDetail";
import { ExperimentComplete } from "./components/ExperimentComplete";
import { IdeaGraveyard } from "./components/IdeaGraveyard";
import { MyPatterns } from "./components/MyPatterns";

type Page =
  | "landing"
  | "signup"
  | "onboarding-1"
  | "onboarding-2"
  | "onboarding-3"
  | "dashboard"
  | "add-idea"
  | "validation-results"
  | "bias-check"
  | "experiment-setup"
  | "experiment-detail"
  | "experiments"
  | "experiment-complete"
  | "graveyard"
  | "patterns";

interface OnboardingData {
  idea: string;
  concerns: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    idea: "",
    concerns: ""
  });

  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleOnboardingDataUpdate = (data: OnboardingData) => {
    setOnboardingData(data);
  };

  return (
    <div className="min-h-screen bg-white">
      {currentPage === "landing" && <LandingPage onNavigate={navigate} />}
      {currentPage === "signup" && <SignUp onNavigate={navigate} />}
      {currentPage === "onboarding-1" && (
        <OnboardingStep1 onNavigate={navigate} onDataUpdate={handleOnboardingDataUpdate} />
      )}
      {currentPage === "onboarding-2" && <OnboardingStep2 onNavigate={navigate} />}
      {currentPage === "onboarding-3" && <OnboardingStep3 onNavigate={navigate} />}
      {currentPage === "dashboard" && <Dashboard onNavigate={navigate} />}
      {currentPage === "experiments" && <Dashboard onNavigate={navigate} />}
      {currentPage === "add-idea" && <AddIdea onNavigate={navigate} />}
      {currentPage === "validation-results" && <ValidationResults onNavigate={navigate} />}
      {currentPage === "bias-check" && <BiasCheck onNavigate={navigate} />}
      {currentPage === "experiment-setup" && <ExperimentSetup onNavigate={navigate} />}
      {currentPage === "experiment-detail" && <ExperimentDetail onNavigate={navigate} />}
      {currentPage === "experiment-complete" && <ExperimentComplete onNavigate={navigate} />}
      {currentPage === "graveyard" && <IdeaGraveyard onNavigate={navigate} />}
      {currentPage === "patterns" && <MyPatterns onNavigate={navigate} />}
    </div>
  );
}
