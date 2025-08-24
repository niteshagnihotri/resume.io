import Modal from "@/components/common/Modal";
import PrimaryBtn from "@/components/common/PrimaryBtn";
import { deleteResume } from "@/utils/apis/resume";
import { errorMessage } from "@/utils/constants";
import { cn, formatDate } from "@/utils/helper";
import { ResumeData } from "@/utils/types";
import { useResumeStore } from "@/utils/useResumeStore";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { AiFillDelete } from "react-icons/ai";

export default function ResumeCard({ data }: { data: ResumeData }) {
  const setResumeData = useResumeStore((state) => state.setData);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const queryClient = useQueryClient();

  const displayResume = () => {
    const { _id, ...rest } = data;
    setResumeData({ ...rest, resumeId: _id });
    router.push("/build");
  };

  function closeDeleteModal() {
    setDeleteModalOpen(false);
  }

  function openDeleteModal() {
    setDeleteModalOpen(true);
  }

  const deleteResumeHandler = async () => {
    try {
      setLoading(true);
      if (data._id) {
        await deleteResume(data._id);
        queryClient.invalidateQueries({ queryKey: ["all_resumes"] });
        toast.success("Deleted Successfully");
        closeDeleteModal();
      } else {
        toast.error("Something went wrong. Please refresh.");
      }
    } catch (error) {
      console.log("error ", error);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col px-5 py-2 bg-white rounded-lg h-48 shadow-lg text-sm justify-between cursor-pointer hover:shadow-sm transition-all duration-300"
      )}
    >
      <div>
        <AiFillDelete
          onClick={openDeleteModal}
          className="text-xl text-slate-500 ml-auto hover:text-red-300 transition-all delay-150 ease-in-out"
        />
      </div>
      <div className="">
        <h3 className="capitalize underline" onClick={displayResume}>
          {data.title}
        </h3>
        <p className="flex-none flex-nowrap">
          Last Updated: {data.createdAt && formatDate(data.createdAt)}
        </p>
      </div>
      <Modal
        isOpen={deleteModalOpen}
        onClose={closeDeleteModal}
        title="Are you sure you want to delete the resume?"
      >
        <p className="pb-5">This will delete your resume data permanently.</p>
        <div className="grid grid-cols-2 gap-10">
          <PrimaryBtn value="Cancel" onClick={closeDeleteModal}/>
          <PrimaryBtn
            value="Delete"
            variant="filled"
            onClick={deleteResumeHandler}
            loading={loading}
            isDisabled={loading}
          />
        </div>
      </Modal>
    </div>
  );
}
