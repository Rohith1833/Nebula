'use client';

import React from 'react';
import Header from '@/components/dashboard/Header';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-void text-bone flex flex-col font-body selection:bg-amber selection:text-void">
      <Header />
      <main className="flex-1 mt-[48px] overflow-hidden">
        {children}
      </main>
    </div>
  );
}
