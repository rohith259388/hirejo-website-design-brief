import { MotionConfig } from "framer-motion";
import { Employers, FAQ, FinalCTA, Footer } from "./components/Closing";
import { GapRoadmap } from "./components/GapRoadmap";
import { Hero } from "./components/Hero";
import { InterviewPrep } from "./components/Interview";
import { Mentors, Principles } from "./components/Mentors";
import { Navbar } from "./components/Navbar";
import { Path } from "./components/Path";
import { PlanWizard } from "./components/PlanWizard";
import { Pricing } from "./components/Pricing";
import { Privacy } from "./components/Privacy";
import { Problem, Shift } from "./components/Problem";
import { Programs } from "./components/Programs";
import { Scores } from "./components/Scores";
import { SmartApply } from "./components/SmartApply";
import { StartingLines } from "./components/StartingLines";
import { ScrollProgress } from "./components/ScrollProgress";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-white">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <Shift />
          <Problem />
          <StartingLines />
          <Path />
          <Scores />
          <Privacy />
          <GapRoadmap />
          <Programs />
          <Mentors />
          <InterviewPrep />
          <SmartApply />
          <Principles />
          <Pricing />
          <Employers />
          <FAQ />
          <FinalCTA />
        </main>
        <Footer />
        <PlanWizard />
      </div>
    </MotionConfig>
  );
}
