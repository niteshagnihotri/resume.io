"use client";
import { authenticateGoogleToken } from "@/utils/apis/auth";
import { errorMessage } from "@/utils/constants";
import { User } from "@/utils/types";
import { GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";

export default function GoogleLoginButton({
  onSuccess,
}: {
  onSuccess: (user: User) => void;
}) {
  return (
    <GoogleLogin
      onSuccess={async (credentialResponse) => {
        if (credentialResponse.credential) {
          try {
            const data = await authenticateGoogleToken(
              credentialResponse.credential
            );
            onSuccess(data.user);
          } catch (error) {
            toast.error(errorMessage);
          }
        }
      }}
      onError={() => {
        toast.error("Login failed");
      }}
    />
  );
}
