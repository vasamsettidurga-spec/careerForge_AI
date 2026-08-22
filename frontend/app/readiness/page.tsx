'use client';

import React from 'react';
import Link from 'next/link';
import { useStudent } from '@/lib/context/student-context';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { Award, CheckCircle2, AlertTriangle, ArrowRight, Sparkles, TrendingUp } from 'lucide-react';

export default function ReadinessPage() {
  const { profile } = useStudent();

  const pillars = [
    { name: 'Technical Skills Baseline', score: 78, weight: '30%', color: 'bg-blue-500', href: '/skills' },
    { name: 'Project Evidence', score: 82, weight: '25%', color: 'bg-emerald-500', href: '/projects' },
    { name: 'Resume ATS Quality', score: 88, weight: '15%', color: 'bg-purple-500', href: '/resume' },
    { name: 'Interview Performance', score: 64, weight: '15%', color: 'bg-amber-500', href: '/interview' },
    { name: 'Job Match Percentage', score: 76, weight: '15%', color: 'bg-rose-500', href: '/jobs' }
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1B2335] pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Award className="w-6 h-6 text-blue-400" /> Multi-Pillar Job Readiness Score Center
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Centralized readiness score dynamically calculated from technical skills, project evidence, ATS resume, interview performance, and job matches.
          </p>
        </div>
      </div>

      {/* Hero Score Gauge Card */}
      <div className="relative overflow-hidden rounded-2xl border border-[#1E293D] bg-gradient-to-r from-[#0F172A] via-[#111C33] to-[#0D1527] p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3">
            <Badge variant="blue">5-PILLAR ALGORITHM EVALUATION</Badge>
            <h2 className="text-3xl font-extrabold text-white">
              Overall Job Readiness: <span className="text-blue-400">{profile.readiness_score}%</span>
            </h2>
            <p className="text-xs text-gray-300 max-w-xl leading-relaxed">
              You are currently <span className="text-emerald-400 font-semibold">On-Track</span> for junior-to-mid Full Stack Developer roles. Strengthening backend architecture in technical interviews will push your score above 85%.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0B101D] border border-blue-500/30 text-center space-y-2 shrink-0">
            <span className="text-xs text-gray-400 font-semibold">TARGET BENCHMARK</span>
            <p className="text-3xl font-black text-emerald-400">85%+</p>
            <span className="text-[10px] text-gray-400 block">Interview Ready Threshold</span>
          </div>
        </div>
      </div>

      {/* 5-Pillar Score Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-bold text-gray-100">
            5-Pillar Weighted Breakdown
          </CardTitle>
          <CardDescription>Click any pillar to navigate directly to its workspace</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {pillars.map((p, i) => (
            <Link key={i} href={p.href} className="block group">
              <div className="p-4 rounded-lg bg-[#0B101D] border border-[#1E273A] group-hover:border-blue-500/40 transition-colors space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-gray-100 group-hover:text-blue-400 transition-colors">{p.name}</span>
                  <span className="text-gray-300">
                    Score: <span className="text-white font-bold">{p.score}%</span> (Weight: {p.weight})
                  </span>
                </div>
                <Progress value={p.score} color={p.color} />
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>

      {/* Strengths & Weaknesses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-emerald-500/20 bg-emerald-500/5">
          <CardHeader>
            <CardTitle className="text-sm font-bold text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Core Key Strengths
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5 text-xs text-gray-200">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>React Component Architecture & Hooks (78%)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Resume ATS Keyword Optimization (88%)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Project Milestone Execution (82%)</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-500/20 bg-amber-500/5">
          <CardHeader>
            <CardTitle className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Primary Weaknesses to Bridge
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5 text-xs text-gray-200">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>Node.js REST API Depth (52%)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>Technical Interview Connection Pooling Mechanics (64%)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>Docker Containerization & AWS Deployment (31%)</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
