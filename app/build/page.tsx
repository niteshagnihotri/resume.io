"use client";
import DivWrapper from "@/components/common/DivWrapper";
import PrimaryBtn from "@/components/common/PrimaryBtn";
import ResumeExportModal from "@/components/resumebuilder/ResumeExportModal";
import ResumeForm from "@/components/resumebuilder/ResumeForm";
import ResumePreview from "@/components/resumebuilder/ResumePreview";
import ResumeTitleExportModal from "@/components/resumebuilder/ResumeTitleExportModal";
import { useAuthStore } from "@/utils/authStore";
import { cn } from "@/utils/helper";
import { useResumeStore } from "@/utils/useResumeStore";
import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaPrint } from "react-icons/fa";

export default function ResumeBuilderPage() {
  const [formVisible, setFormVisible] = useState(true);
  const contentRef = useRef<HTMLDivElement>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const { isAuthenticated } = useAuthStore();
  const resumeData = useResumeStore((state) => state.data);
  const reset = useResumeStore((state) => state.reset);
  const [formKey, setFormKey] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  const handleReset = () => {
    reset();
    setFormKey((prev) => prev + 1);
  };


  useEffect(() => {
    setIsHydrated(true);
  }, []);


  return (
    <DivWrapper className="min-h-[80vh] pt-0">
      <div className="flex flex-col md:flex-row items-center gap-5 justify-between">
        <p className="">
        Title : {isHydrated ? (resumeData?.title || "Untitled Resume") : "Untitled Resume"}
        </p>
        <div className="flex items-center gap-5">
          <button
            onClick={() => setFormVisible((prev) => !prev)}
            className="flex items-center gap-2 lg:hidden border-2 border-primary-light hover:opacity-70 px-5 py-1.5 rounded-full text-sm "
          >
            {formVisible ? "View Resume" : "Show Content"}
          </button>
          <PrimaryBtn value="Reset" onClick={handleReset} className="py-1.5" />
          {isHydrated && resumeData.resumeId && (
            <PrimaryBtn value="Save" className="py-1.5" />
          )}
          <button
            onClick={() => setShowExportModal(true)}
            className={cn(
              "flex items-center gap-2 border-2 border-primary-light hover:opacity-70 px-5 py-1.5 rounded-full text-sm "
            )}
          >
            <FaPrint /> <span className="hidden sm:block">Export</span>
          </button>
          {!isAuthenticated ? (
            <ResumeExportModal
              contentRef={contentRef}
              isOpen={showExportModal}
              closeModal={() => setShowExportModal(false)}
            />
          ) : (
            <ResumeTitleExportModal
              contentRef={contentRef}
              isOpen={showExportModal}
              closeModal={() => setShowExportModal(false)}
            />
          )}
        </div>
      </div>

      <div className="flex flex-col xl:flex-row justify-between w-full items-start gap-12 xl:gap-4">
        {/* Form Section */}
        {formVisible && (
          <div className="p-4 rounded-xl shadow-sm bg-white h-full min-h-[500px] w-full sm:max-w-[794px] mx-auto xl:max-w-1/2">
            <ResumeForm key={formKey} />
          </div>
        )}

        {/* Toggle Button */}
        <button
          onClick={() => setFormVisible((prev) => !prev)}
          className="xl:flex rotate-90 xl:rotate-0 h-fit hidden rounded-full p-2 bg-white hover:opacity-80 border-2 border-primary-light text-primary self-start mt-5"
          title="Toggle Preview"
        >
          {formVisible ? <FaChevronLeft /> : <FaChevronRight />}
        </button>

        {/* Preview Section */}
        <div className="p-2 rounded-lg shadow-sm bg-primary-light overflow-auto w-full max-h-[1250px] max-w-[794px] mx-auto">
          <div ref={contentRef}>
            <ResumePreview />
          </div>
        </div>
      </div>
    </DivWrapper>
  );
}
