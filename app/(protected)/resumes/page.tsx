"use client";
import DivWrapper from '@/components/common/DivWrapper';
import Loader from '@/components/common/Loader';
import ResumeCard from '@/components/resumebuilder/sections/ResumeCard';
import { getAllResumes } from '@/utils/apis/resume';
import { ResumeData } from '@/utils/types';
import { useQuery } from '@tanstack/react-query';
import React from 'react'

export default function ResumesPage() {
  const { data: resumes, status } = useQuery({
    queryKey: ["all_resumes"],
    queryFn: getAllResumes,
  });

  return (
    <DivWrapper>
      {status === "pending" && <Loader />}
      {status === "success" &&
        (resumes?.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 px-5 gap-10">
            {resumes.map((resume: ResumeData, index: number) => (
              <ResumeCard key={index} data={resume} />
            ))}
          </div>
        ) : (
          <div>No Resume Exists</div>
        ))}
    </DivWrapper>
  );
}
