import PrimaryBtn from "@/components/common/PrimaryBtn";
import TextInput from "@/components/common/TextInput";
import { ResumeData, SkillItem } from "@/utils/types";
import { useResumeStore } from "@/utils/useResumeStore";
import type { Dispatch, SetStateAction } from "react";
import { useFormContext } from "react-hook-form";
import { FaTrash } from "react-icons/fa";

export default function SkillsSection() {
  const {
    register,
    formState: { errors },
    setValue,
  } = useFormContext<ResumeData>();

  const resumeData = useResumeStore((state) => state.data);
  const setResumeData = useResumeStore((state) => state.setData);
  const skills = resumeData.skills;

  const updateSkills = (newList: SkillItem[]) => {
    setResumeData({ ...resumeData, skills: newList });
    setValue("skills", newList, { shouldValidate: true, shouldDirty: true });
  };

  const addSkills = () => {
    const newSkill = {
      title: "",
      description: "",
    };
    updateSkills([...skills, newSkill]);
  };

  const deleteSkill = (index: number) => {
    const updated = [...skills];
    updated.splice(index, 1);
    updateSkills(updated);
  };

  const handleChange = <K extends keyof SkillItem>(
    index: number,
    field: K,
    value: SkillItem[K]
  ) => {
    const updated = [...skills];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    updateSkills(updated);
  };

  return (
    <div className="space-y-6">
      {skills.length > 0 && (
        <div className="space-y-2">
          {skills.map((_, index) => (
            <div
              key={index}
              className="border p-4 rounded-md shadow relative space-y-4"
            >
              <div className="flex items-center justify-between w-full">
                <h1 className="text-lg font-semibold text-primary">
                  Skill {index + 1}
                </h1>
                <button
                  type="button"
                  onClick={() => deleteSkill(index)}
                  className="text-slate-400 hover:text-red-700"
                >
                  <FaTrash />
                </button>
              </div>
              <TextInput
                label="Title"
                name={`skills.${index}.title`}
                register={register}
                errors={errors}
                placeholder="Eg. Programming languages "
                onChange={(e) => handleChange(index, "title", e.target.value)}
              />

              <TextInput
                label="Description"
                name={`skills.${index}.description`}
                register={register}
                errors={errors}
                placeholder="Eg. C++, Java, Javascript"
                onChange={(e) =>
                  handleChange(index, "description", e.target.value)
                }
              />
            </div>
          ))}
        </div>
      )}
      <PrimaryBtn
        value="+ Add Skill"
        variant="outlined"
        className="flex ml-auto px-6"
        onClick={addSkills}
      />
    </div>
  );
}
