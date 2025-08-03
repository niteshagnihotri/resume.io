"use client";
import DivWrapper from "@/components/common/DivWrapper";
import GoogleLoginButton from "@/components/common/GoogleLoginButton";
import { useAuthStore } from "@/utils/authStore";
import { User } from "@/utils/types";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { setUser } = useAuthStore();
  const router = useRouter();

  function loginUser(user: User){
    setUser(user);
    router.push("/resumes");
  }

  return (
    <div className="min-h-[80vh]">
      <DivWrapper className="flex flex-col md:flex-row items-center gap-10 sm:mt-10 px-6 lg:px-20">
        <div className="w-full p-4 sm:p-8 bg-primary/10 flex flex-col justify-center space-y-4 backdrop-blur-sm">
          <h2 className="text-2xl font-semibold">Why Join Us?</h2>
          <ul className="space-y-2 list-disc list-inside text-sm">
            <li>Generate professional resumes in seconds</li>
            <li>AI-powered job matching</li>
            <li>Customize for every job post</li>
            <li>Store and manage unlimited resume versions</li>
          </ul>
        </div>
        <div className="w-full sm:px-10 max-w-lg">
          <h1 className="text-xl text-center font-bold mb-10 sm:mb-4">Login Now</h1>
          <div className="w-full">
            <GoogleLoginButton
              onSuccess={loginUser}
            />
          </div>
        </div>
      </DivWrapper>
    </div>
  );
}