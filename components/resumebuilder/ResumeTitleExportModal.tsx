import React, { RefObject, useState } from "react";
import Modal from "../common/Modal";
import PrimaryBtn from "../common/PrimaryBtn";
import { useResumeStore } from "@/utils/useResumeStore";
import { exportResume, saveResume } from "@/utils/apis/resume";
import { errorMessage } from "@/utils/constants";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function ResumeTitleExportModal({
  isOpen,
  closeModal,
  contentRef,
}: {
  isOpen: boolean;
  closeModal: () => void;
  contentRef: RefObject<HTMLDivElement | null>;
}) {
  const setResumeData = useResumeStore((state) => state.setData);
  const reset = useResumeStore((state) => state.reset);
  const resumeData = useResumeStore((state) => state.data);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleDownload(newResume: boolean = false) {
    try {
      setLoading(true);
      await exportResume(contentRef);
      const dataToSave = newResume
        ? (({ resumeId, ...rest }) => rest)(resumeData)
        : resumeData;

      await saveResume(dataToSave);
      await saveResume(resumeData);
      reset();
      router.push("/resumes");
      closeModal();
    } catch (error) {
      console.log("error", error);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="Do you want to name your resume ?"
    >
      <div className="">
        <div className="flex flex-col space-y-1 py-3">
          <label htmlFor="title">Resume Title</label>
          <input
            type="text"
            name="title"
            id="title"
            placeholder=""
            defaultValue={resumeData.title ?? "Untitled Resume"}
            className="border text-sm px-2 py-2 rounded-md accent-primary outline-primary-light"
            onChange={(event) =>
              setResumeData({ ...resumeData, title: event.target.value.trim() })
            }
          />
        </div>
        {!resumeData.resumeId && (
          <div className="flex items-center pt-2 gap-3 flex-col sm:flex-row justify-end">
            <PrimaryBtn
              loading={loading}
              isDisabled={loading}
              value="Export PDF"
              onClick={() => handleDownload()}
            />
          </div>
        )}
        {resumeData.resumeId && (
          <div className="grid grid-cols-2 gap-8 mt-5">
            <PrimaryBtn
              loading={loading}
              isDisabled={loading}
              value="Save as New"
              onClick={() => handleDownload(true)}
            />
            <PrimaryBtn
              loading={loading}
              isDisabled={loading}
              value="Update"
              variant="filled"
              onClick={() => handleDownload()}
            />
          </div>
        )}
      </div>
    </Modal>
  );
}
