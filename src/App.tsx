import { MotionConfig } from "framer-motion";
import { Buddy } from "./components/Buddy";
import { CareerMemory } from "./components/CareerMemory";
import { FAQ, FinalCTA, Footer } from "./components/Closing";
import { Community } from "./components/Community";
import { Company } from "./components/Company";
import { Copilot, Transcription } from "./components/Copilot";
import { Hero } from "./components/Hero";
import { HowItHelps } from "./components/HowItHelps";
import { InterviewPrep, MockInterview } from "./components/Interview";
import { JobAnalysis } from "./components/JobAnalysis";
import { Journey } from "./components/Journey";
import { Navbar } from "./components/Navbar";
import { Report } from "./components/Report";
import { Resume } from "./components/Resume";
import { StoryRail } from "./components/StoryRail";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-white">
        <StoryRail />
        <Navbar />
        <main>
          <Hero />
          <HowItHelps />
          <JobAnalysis />
          <Resume />
          <InterviewPrep />
          <MockInterview />
          <Copilot />
          <Transcription />
          <Buddy />
          <Report />
          <CareerMemory />
          <Company />
          <Community />
          <Journey />
          <FAQ />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
