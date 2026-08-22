'use client';

import React from 'react';
import Link from 'next/link';
import { useStudent } from '@/lib/context/student-context';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { 
  Sparkles, 
  ArrowRight, 
  Target, 
  Map, 
  FolderGit2, 
  FileText, 
  Mic, 
  Briefcase,
  AlertTriangle,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';

export default function DashboardPage() {
  const { profile, skills } = useStudent();

  const criticalGaps = skills.filter(s => s.priority === 'CRITICAL');
  const highGaps = skills.filter(s => s.priority === 'HIGH');

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Executive Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[#1E293D] bg-gradient-to-r from-[#0F172A] via-[#111C33] to-[#0D1527] p-8 shadow-2xl">
        <div className="absolute right-0 top-0 -mr-16 -mt-16 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="blue" className="text-xs px-2.5 py-0.5 font-semibold">
                AI CAREER OPERATING SYSTEM
              </Badge>
              <span className="text-xs text-gray-400 font-mono">Alex Kumar • Student ID #8492</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Good morning, Alex 👋
            </h1>
            <p className="text-sm text-gray-300 max-w-xl">
              Targeting <span className="text-blue-400 font-semibold">{profile.role}</span> with target salary of <span className="text-emerald-400 font-semibold">{profile.target_salary}</span>.
            </p>
          </div>

          {/* Readiness Score Radial Gauge Card */}
          <div className="flex items-center gap-4 bg-[#0B101D]/80 p-5 rounded-xl border border-blue-500/20 backdrop-blur-md">
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="40" cy="40" r="34" stroke="#1F293D" strokeWidth="7" fill="transparent" />
                <circle 
                  cx="40" 
                  cy="40" 
                  r="34" 
                  stroke="#3B82F6" 
                  strokeWidth="7" 
                  strokeDasharray="213"
                  strokeDashoffset={213 - (213 * profile.readiness_score) / 100}
                  strokeLinecap="round"
                  fill="transparent" 
                />
              </svg>
              <span className="absolute text-xl font-bold text-white">{profile.readiness_score}%</span>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">Overall Readiness</p>
              <p className="text-sm font-semibold text-emerald-400 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> High On-Track
              </p>
              <Link href="/readiness" className="text-xs text-blue-400 hover:underline mt-1 inline-block">
                View 5-Pillar Breakdown →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* NEXT BEST ACTION BANNER */}
      <Card className="border-blue-500/30 bg-blue-500/5 shadow-lg">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="blue" className="text-[10px] uppercase font-bold tracking-wider">
                  RECOMMENDED NEXT ACTION
                </Badge>
              </div>
              <h3 className="text-base font-bold text-gray-100 mt-0.5">
                {profile.next_best_action}
              </h3>
              <p className="text-xs text-gray-400">
                Completing this action will increase your overall readiness score by +4%.
              </p>
            </div>
          </div>
          <Link href="/roadmap">
            <Button variant="primary" size="md" className="gap-2 font-semibold">
              Continue Roadmap <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </Card>

      {/* Core Career Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Link href="/roadmap" className="group">
          <Card className="group-hover:border-blue-500/40 transition-colors">
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-400 font-medium">Roadmap</p>
              <Map className="w-4 h-4 text-blue-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-2">64%</p>
            <Progress value={64} className="mt-3 h-1.5" color="bg-blue-500" />
            <p className="text-[10px] text-gray-400 mt-2">2 of 6 modules completed</p>
          </Card>
        </Link>

        <Link href="/projects" className="group">
          <Card className="group-hover:border-blue-500/40 transition-colors">
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-400 font-medium">Projects</p>
              <FolderGit2 className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-2">3 / 5</p>
            <Progress value={82} className="mt-3 h-1.5" color="bg-emerald-500" />
            <p className="text-[10px] text-gray-400 mt-2">82% evaluation score</p>
          </Card>
        </Link>

        <Link href="/resume" className="group">
          <Card className="group-hover:border-blue-500/40 transition-colors">
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-400 font-medium">Resume ATS</p>
              <FileText className="w-4 h-4 text-purple-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-2">88%</p>
            <Progress value={88} className="mt-3 h-1.5" color="bg-purple-500" />
            <p className="text-[10px] text-gray-400 mt-2">High Keyword Match</p>
          </Card>
        </Link>

        <Link href="/interview" className="group">
          <Card className="group-hover:border-blue-500/40 transition-colors">
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-400 font-medium">Interview</p>
              <Mic className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-2">64%</p>
            <Progress value={64} className="mt-3 h-1.5" color="bg-amber-500" />
            <p className="text-[10px] text-gray-400 mt-2">Technical Depth Gap</p>
          </Card>
        </Link>

        <Link href="/jobs" className="group">
          <Card className="group-hover:border-blue-500/40 transition-colors">
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-400 font-medium">Job Match</p>
              <Briefcase className="w-4 h-4 text-rose-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-2">76%</p>
            <Progress value={76} className="mt-3 h-1.5" color="bg-rose-500" />
            <p className="text-[10px] text-gray-400 mt-2">Targeting TechScale Solutions</p>
          </Card>
        </Link>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Skill Gaps Card */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" /> Priority Skill Gaps
              </CardTitle>
              <CardDescription>Target skills requiring immediate attention for Full Stack Developer role</CardDescription>
            </div>
            <Link href="/skills">
              <Button variant="ghost" size="sm" className="text-xs text-blue-400">View All Skills →</Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {skills.map((skill) => (
              <div key={skill.id} className="p-3.5 rounded-lg bg-[#0B101D] border border-[#1B2335] space-y-2">
                <div className="flex items-center justify-between text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-100 font-semibold">{skill.name}</span>
                    <Badge 
                      variant={skill.priority === 'CRITICAL' ? 'rose' : skill.priority === 'HIGH' ? 'amber' : 'blue'}
                    >
                      {skill.priority}
                    </Badge>
                  </div>
                  <span className="text-xs text-gray-400">
                    Current: <span className="text-gray-200 font-bold">{skill.current_score}%</span> / Target: {skill.target_score}%
                  </span>
                </div>
                <Progress 
                  value={skill.current_score} 
                  color={skill.current_score < 40 ? 'bg-rose-500' : skill.current_score < 65 ? 'bg-amber-500' : 'bg-emerald-500'} 
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* AI Insight & Audit Activity Feed */}
        <div className="space-y-6">
          {/* AI Career Insight Card */}
          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader>
              <CardTitle className="text-sm font-bold text-purple-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> AI Career Insight
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-300 italic leading-relaxed">
                "Strengthen your Node.js backend architecture and database connection pooling before your upcoming technical interview. Practicing REST API design will increase your job match to 84%."
              </p>
            </CardContent>
          </Card>

          {/* Audit Feed */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-bold text-gray-200">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5" />
                <div>
                  <p className="text-gray-200 font-medium">React Frontend Mastery completed</p>
                  <p className="text-[10px] text-gray-400">Roadmap progress updated to 64%</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs">
                <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5" />
                <div>
                  <p className="text-gray-200 font-medium">Resume ATS score updated</p>
                  <p className="text-[10px] text-gray-400">Scored 88% against target keywords</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs">
                <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5" />
                <div>
                  <p className="text-gray-200 font-medium">Technical Mock Interview</p>
                  <p className="text-[10px] text-gray-400">Evaluated score: 64% (PostgreSQL questions)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
