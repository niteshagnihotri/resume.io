import { apiUrl } from "../constants";

export async function authenticateGoogleToken(googleIdToken: string) {
  try {
    const authRes = await fetch(apiUrl + "/api/auth/google", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ token: googleIdToken }),
    });
    if (!authRes.ok) throw new Error("Login failed");
    const authData = await authRes.json();
    return authData;
  } catch (error) {
    console.log("authenticateGoogleToken failed ", error);
    throw new Error("authenticateGoogleToken failed");
  }
}

export async function logoutUserFromBackend() {
  try {
    const authRes = await fetch(apiUrl + "/api/auth/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });

    const authData = await authRes.json();
    return authData;
  } catch (error) {
    console.log("logoutUserFromBackend error", error);
    throw new Error("logoutUserFromBackend failed");
  }
}
