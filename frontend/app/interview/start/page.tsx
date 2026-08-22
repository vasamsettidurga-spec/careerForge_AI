'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, Mic, Play, Sparkles } from 'lucide-react';

export default function InterviewStartPage() {
  const router = useRouter();
  const [role, setRole] = useState('Full Stack Developer');
  const [interviewType, setInterviewType] = useState('Technical');
  const [difficulty, setDifficulty] = useState('Medium');
  const [isStarting, setIsStarting] = useState(false);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    setIsStarting(true);
    setTimeout(() => {
      setIsStarting(false);
      router.push('/interview/sess-101');
    }, 1200);
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <Link href="/interview" className="inline-flex items-center gap-2 text-xs text-blue-400 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Interview Hub
      </Link>

      <Card className="border-amber-500/20">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
            <Mic className="w-5 h-5 text-amber-400" /> Configure Mock Interview Session
          </CardTitle>
          <CardDescription>
            Tailor the interview focus, target role, and initial difficulty. Our Adaptive AI engine will adjust in real-time.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleStart} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-gray-300 font-medium">Target Role</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-gray-300 font-medium">Interview Focus Type</label>
              <select
                value={interviewType}
                onChange={(e) => setInterviewType(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-amber-500"
              >
                <option value="Technical">Technical Deep Dive</option>
                <option value="System Design">System Design & Architecture</option>
                <option value="Behavioral">Behavioral & HR</option>
                <option value="Company Specific">Company Specific (TechScale / SaaS)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-gray-300 font-medium">Initial Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-amber-500"
              >
                <option value="Easy">Easy (Foundations)</option>
                <option value="Medium">Medium (Standard Senior Level)</option>
                <option value="Hard">Hard (Advanced Edge Cases)</option>
                <option value="Expert">Expert (Staff/Principal Architecture)</option>
              </select>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full gap-2 mt-4 font-semibold bg-amber-600 hover:bg-amber-500 shadow-amber-500/20"
              disabled={isStarting}
            >
              {isStarting ? (
                <>Initializing AI Interview Room...</>
              ) : (
                <>
                  <Play className="w-4 h-4" /> Enter Interactive Interview Room
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
