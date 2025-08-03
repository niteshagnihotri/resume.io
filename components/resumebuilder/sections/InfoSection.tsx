import TextInput from "@/components/common/TextInput";
import { ResumeData } from "@/utils/types";
import { useResumeStore } from "@/utils/useResumeStore";
import { useFormContext } from "react-hook-form";

export default function InfoSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ResumeData>();

  const resumeData = useResumeStore((state) => state.data);
  const setResumeData = useResumeStore((state) => state.setData);

  // 🔁 Inline generic update function for personalInfo fields
  const handleChange = <T extends keyof ResumeData["personalInfo"]>(
    field: T
  ) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setResumeData({
      ...resumeData,
      personalInfo: {
        ...resumeData.personalInfo,
        [field]: e.target.value,
      },
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <TextInput
        name="personalInfo.name"
        label="Full Name"
        register={register}
        errors={errors}
        placeholder="Enter Full Name"
        onChange={handleChange("name")}
      />
      <TextInput
        name="personalInfo.email"
        label="Email Address"
        type="email"
        register={register}
        errors={errors}
        placeholder="Enter Email Address"
        onChange={handleChange("email")}
      />
      <TextInput
        name="personalInfo.phone"
        label="Phone Number"
        type="tel"
        register={register}
        errors={errors}
        placeholder="Enter Phone Number"
        onChange={handleChange("phone")}
      />
      <TextInput
        name="personalInfo.location"
        label="Location"
        type="text"
        register={register}
        errors={errors}
        placeholder="City, State, Country"
        onChange={handleChange("location")}
      />
      <TextInput
        name="personalInfo.github"
        label="Github"
        type="text"
        register={register}
        errors={errors}
        placeholder="Github link"
        onChange={handleChange("github")}
      />
      <TextInput
        name="personalInfo.linkedIn"
        label="LinkedIn"
        type="text"
        register={register}
        errors={errors}
        placeholder="LinkedIn link"
        onChange={handleChange("linkedIn")}
      />
      <TextInput
        name="personalInfo.portfolio"
        label="Portfolio"
        type="text"
        register={register}
        errors={errors}
        placeholder="Portfolio link"
        onChange={handleChange("portfolio")}
      />
    </div>
  );
}