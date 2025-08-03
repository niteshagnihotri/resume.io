import PrimaryBtn from "@/components/common/PrimaryBtn";
import TextInput from "@/components/common/TextInput";
import { ResumeData } from "@/utils/types";
import { useFormContext } from "react-hook-form";
import { FaTrash } from "react-icons/fa";
import { useResumeStore } from "@/utils/useResumeStore";

export default function AchievementSection() {
  const {
    register,
    formState: { errors },
    setValue,
  } = useFormContext<ResumeData>();

  const resumeData = useResumeStore((state) => state.data);
  const setResumeData = useResumeStore((state) => state.setData);
  const achievements = resumeData.achievements;

  const updateAchievements = (newList: string[]) => {
    setResumeData({ ...resumeData, achievements: newList });
    setValue("achievements", newList, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleAchievementChange = (index: number, value: string) => {
    const updated = [...achievements];
    updated[index] = value;
    updateAchievements(updated);
  };

  const addAchievement = () => {
    updateAchievements([...achievements, ""]);
  };

  const removeAchievement = (index: number) => {
    const updated = achievements.filter((_, i) => i !== index);
    updateAchievements(updated);
  };

  return (
    <div className="space-y-4">
      {achievements.length > 0 && (
        <div className="space-y-3">
          {achievements.map((achievement, index) => (
            <div key={index} className="flex items-center gap-2">
              <TextInput<ResumeData>
                name={`achievements.${index}`}
                register={register}
                defaultVal={achievement}
                errors={errors}
                placeholder="Enter Achievement "
                onChange={(e) => handleAchievementChange(index, e.target.value)}
              />
              <button
                type="button"
                onClick={() => removeAchievement(index)}
                className=" text-slate-400"
                title="Delete"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>
      )}

      <PrimaryBtn
        value="+ Add"
        variant="outlined"
        className="flex ml-auto px-8"
        onClick={addAchievement}
      />
    </div>
  );
}
