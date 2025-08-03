import { exportResume, saveResume } from "@/utils/apis/resume";
import { useAuthStore } from "@/utils/authStore";
import { CredentialResponse } from "google-one-tap";
import { useState, type RefObject } from "react";
import toast from "react-hot-toast";
import Modal from "../common/Modal";
import PrimaryBtn from "../common/PrimaryBtn";
import GoogleLoginButton from "../common/GoogleLoginButton";
import { User } from "@/utils/types";
import { useResumeStore } from "@/utils/useResumeStore";
import { errorMessage } from "@/utils/constants";

export default function ResumeExportModal({
  isOpen,
  closeModal,
  contentRef,
}: {
  isOpen: boolean;
  closeModal: () => void;
  contentRef: RefObject<HTMLDivElement | null>;
}) {
  const resumeData = useResumeStore((state) => state.data);

  const [loading, setLoading] = useState({
    unAuthorizedExport: false,
    authorizedExport: false,
  });
  const { setUser } = useAuthStore();

  const handleDownload = async () => {
    try {
      setLoading({ ...loading, unAuthorizedExport: true });
      await exportResume(contentRef);
      closeModal();
    } catch (error) {
      console.log("error", error);
      toast.error(errorMessage);
    } finally {
      setLoading({ ...loading, unAuthorizedExport: true });
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} title="Save Your Progress?">
      <div className="space-y-4">
        <p className="text-sm text-zinc-700">
          Would you like to save your resume data for future editing and easy
          access?
        </p>

        <ul className="list-disc pl-5 text-sm text-zinc-600 space-y-1">
          <li>Sign in to securely store and manage your resume data.</li>
          <li>Or continue without saving and directly export your resume.</li>
        </ul>

        <div className="flex items-center pt-5 gap-3 flex-col sm:flex-row">
          <PrimaryBtn
            loading={loading.unAuthorizedExport}
            value="Continue Without Saving"
            onClick={handleDownload}
            className="text-sm h-10"
          />
          {!loading.authorizedExport ? (
            <GoogleLoginButton onSuccess={setUser} />
          ) : (
            <PrimaryBtn value="Sign in with Google" loading={true} />
          )}
        </div>
      </div>
    </Modal>
  );
}
