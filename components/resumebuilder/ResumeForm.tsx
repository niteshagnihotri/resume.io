import { useForm, FormProvider } from "react-hook-form";
import { useState } from "react";
import InfoSection from "./sections/InfoSection";
import ExperienceSection from "./sections/ExperienceSection";
import StepTabs from "./sections/StepTabs";
import EducationSection from "./sections/EducationSection";
import AchievementSection from "./sections/AchievementSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectSection from "./sections/ProjectSection";
import SummarySection from "./sections/SummarySection";
import { ResumeData } from "@/utils/types";
import PrimaryBtn from "../common/PrimaryBtn";
import { useResumeStore } from "@/utils/useResumeStore";

const sections = [
  "INFOMATION",
  "SUMMARY",
  "EXPERIENCE",
  "EDUCATION",
  "PROJECTS",
  "SKILLS",
  "ACHIEVEMENTS",
];

export default function ResumeForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const resumeData = useResumeStore((state) => state.data);
  const methods = useForm<ResumeData>({ defaultValues: resumeData });

  const onSubmit = (data: ResumeData) => {
    console.log("Final Resume Data:", data);
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return <InfoSection />;
      case 1:
        return <SummarySection />;
      case 2:
        return <ExperienceSection />;
      case 3:
        return <EducationSection />;
      case 4:
        return <ProjectSection />;
      case 5:
        return <SkillsSection />;
      case 6:
        return <AchievementSection />;
      default:
        return <div>Coming soon...</div>;
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="space-y-8 md:space-y-4 px-5 flex flex-col justify-between min-h-[500px]"
      >
        <div className="space-y-5">
          <StepTabs
            currentStep={currentStep}
            sections={sections}
            setCurrentStep={setCurrentStep}
          />
          <div>{renderCurrentStep()}</div>
        </div>
        <div className="flex justify-between">
          <PrimaryBtn
            value="Previous"
            isDisabled={currentStep == 0}
            onClick={() =>
              setCurrentStep((prev) => (prev - 1 < 0 ? 0 : prev - 1))
            }
          />
          {currentStep < sections.length - 1 && (
            <PrimaryBtn
              value="Next"
              variant="filled"
              onClick={() => setCurrentStep((prev) => prev + 1)}
              className="px-10"
            />
          )}
        </div>
      </form>
    </FormProvider>
  );
}
