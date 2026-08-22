import React from 'react';
import './globals.css';
import { StudentProvider } from '@/lib/context/student-context';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';

export const metadata = {
  title: 'CareerForge AI — Continuous Career Intelligence Platform',
  description: 'AI-powered career goal analysis, dynamic roadmaps, project generator, resume builder, interview coach, and job readiness score for students.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#080B11] text-gray-100 min-h-screen font-sans flex">
        <StudentProvider>
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0">
            <Header />
            <main className="ml-64 p-8 flex-1 overflow-y-auto">
              {children}
            </main>
          </div>
        </StudentProvider>
      </body>
    </html>
  );
}
