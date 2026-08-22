'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, Briefcase, Sparkles } from 'lucide-react';

export default function JobAnalyzeInputPage() {
  const router = useRouter();
  const [company, setCompany] = useState('TechScale Solutions');
  const [role, setRole] = useState('Full Stack Engineer');
  const [jobDescription, setJobDescription] = useState(
    `We are seeking a Full Stack Engineer proficient in React, Node.js REST APIs, PostgreSQL, and Docker. Responsibilities include building scalable SaaS web applications, database query optimization, and containerized deployments.`
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      router.push('/jobs');
    }, 1200);
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <Link href="/jobs" className="inline-flex items-center gap-2 text-xs text-blue-400 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Job Analyzer
      </Link>

      <Card className="border-rose-500/20">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-rose-400" /> Job Description AI Parser
          </CardTitle>
          <CardDescription>
            Paste the raw text of a job posting. Our AI extracts skill requirements and evaluates your candidate match.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAnalyze} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-gray-300 font-medium">Company Name</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-rose-500"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-gray-300 font-medium">Job Title</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-rose-500"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-gray-300 font-medium">Job Description Text</label>
              <textarea
                rows={6}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 text-xs focus:outline-none focus:border-rose-500 leading-relaxed"
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full gap-2 mt-4 font-semibold bg-rose-600 hover:bg-rose-500 shadow-rose-500/20"
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <>Extracting Requirements & Computing Match...</>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Extract Skills & Calculate Job Match
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
