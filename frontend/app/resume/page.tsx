'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { FileText, Edit3, Eye, Sparkles, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export default function ResumeDashboardPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1B2335] pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-purple-400" /> AI Resume Builder & ATS Scanner
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Build ATS-optimized resumes auto-populated from your projects, verified skills, and career target.
          </p>
        </div>

        <div className="flex gap-3">
          <Link href="/resume/preview">
            <Button variant="outline" size="sm" className="gap-2">
              <Eye className="w-4 h-4" /> Live Preview
            </Button>
          </Link>
          <Link href="/resume/editor">
            <Button variant="primary" size="sm" className="gap-2 bg-purple-600 hover:bg-purple-500 shadow-purple-500/20">
              <Edit3 className="w-4 h-4" /> Open Resume Editor
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-purple-500/30 bg-purple-500/5">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-purple-300">Overall ATS Score</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-3xl font-extrabold text-white">88%</p>
            <Progress value={88} color="bg-purple-500" />
            <p className="text-[10px] text-gray-400">Targeting Full Stack Engineer roles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-gray-300">Completeness</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-3xl font-extrabold text-white">92%</p>
            <Progress value={92} color="bg-emerald-500" />
            <p className="text-[10px] text-gray-400">Header, Summary, Experience & Projects filled</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-gray-300">Skills Coverage</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-3xl font-extrabold text-white">82%</p>
            <Progress value={82} color="bg-blue-500" />
            <p className="text-[10px] text-gray-400">5 of 6 target skills explicitly present</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-bold text-gray-100">Current Resume Version</CardTitle>
            <CardDescription>Full Stack Software Engineer Resume • Updated today</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs text-gray-300">
            <div className="p-4 rounded-lg bg-[#0B101D] border border-[#1E273A] space-y-2">
              <h4 className="font-bold text-gray-100">Alex Kumar</h4>
              <p className="text-gray-400">alex.kumar@example.com • +91 98765 43210 • Bangalore, India</p>
              <p className="pt-2 italic text-gray-300">
                "Passionate Full Stack Software Engineer with expertise in modern Web applications, React, Node.js, and database design. Proven track record building production-ready projects and optimizing backend performance."
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Link href="/resume/editor">
                <Button variant="primary" size="sm" className="gap-2">
                  <Sparkles className="w-4 h-4" /> AI Enhance Bullets
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Missing Keywords Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-bold text-gray-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Missing ATS Keywords
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              • Docker Containerization
            </div>
            <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              • CI/CD Pipeline
            </div>
            <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              • Microservices Architecture
            </div>

            <Link href="/resume/analysis" className="inline-block pt-2">
              <Button variant="ghost" size="sm" className="text-xs text-purple-400 gap-1 p-0">
                Detailed Analysis <ArrowRight className="w-3 h-3" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
