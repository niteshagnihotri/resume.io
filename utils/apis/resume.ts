import type { RefObject } from "react";
import { apiUrl } from "../constants";
import type { ResumeData } from "../types";

export const exportResume = async (
  contentRef: RefObject<HTMLDivElement | null>
) => {
  try {
    const html = contentRef.current?.outerHTML;
    if (!html) return;
    const response = await fetch(apiUrl + "/api/pdf/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ html }),
    });
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "resume.pdf";
    link.click();
  } catch (error) {
    console.log("fetchPDF : ", error);
    throw new Error("Error occured while fetching exported pdf");
  }
};

export async function saveResume(resumeData: ResumeData) {
  try {
    const response = await fetch(apiUrl + "/api/resume", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({data: resumeData}),
    });
    const jsonResponse = await response.json();
    return jsonResponse;
  } catch (error) {
    console.log("saveResume : ", error);
    throw new Error("Error occured while saving resume data");
  }
}


export async function getAllResumes() {
  try {
    const response = await fetch(apiUrl + "/api/resume", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });
    const jsonResponse = await response.json();
    return jsonResponse;
  } catch (error) {
    console.log("getAllResumes : ", error);
    throw new Error("Error occured while saving resume data");
  }
}


  export async function deleteResume(id: string) {
    try {
      const response = await fetch(apiUrl + `/api/resume/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      const jsonResponse = await response.json();
      return jsonResponse;
    } catch (error) {
      console.log("deleteResume : ", error);
      throw new Error("Error occured while deleting resume data");
    }
  }

