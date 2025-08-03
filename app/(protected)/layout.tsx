"use client";
import ReactQueryProvider from '@/utils/reactQueryProvider'
import React from 'react'

export default function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReactQueryProvider>{children}</ReactQueryProvider>
  )
}
