import { formatDate } from "@/utils/helper";
import { ResumeData } from "@/utils/types";
import { useResumeStore } from "@/utils/useResumeStore";
import { useRouter } from "next/navigation";

export default function ResumeCard({ data }: { data: ResumeData }) {
  const setResumeData = useResumeStore((state) => state.setData);
  const router = useRouter();

  const displayResume = () => {
    const { _id, ...rest } = data;
    setResumeData({ ...rest, resumeId: _id });
    router.push("/build");
  };

  return (
    <div
      onClick={displayResume}
      className="flex flex-col px-5 py-2 bg-white rounded-lg h-48 shadow-lg text-sm justify-between cursor-pointer hover:shadow-sm transition-all duration-300"
    >
      <div>
        
      </div>
      <div className="">
        <h3 className="capitalize">{data.title}</h3>
        <p className="flex-none flex-nowrap">
          Last Updated: {data.createdAt && formatDate(data.createdAt)}
        </p>
      </div>
    </div>
  );
}
