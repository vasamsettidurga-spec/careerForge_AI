'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { Briefcase, Plus, ArrowRight, Building2, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function JobsDashboardPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1B2335] pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-rose-400" /> Job Description Analyzer & Gap Finder
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Paste target job specs to extract required skills, compute your exact Job Match %, and trigger custom learning recommendations.
          </p>
        </div>

        <Link href="/jobs/analyze">
          <Button variant="primary" size="sm" className="gap-2 bg-rose-600 hover:bg-rose-500 shadow-rose-500/20 font-semibold">
            <Plus className="w-4 h-4" /> Analyze New Job Specs
          </Button>
        </Link>
      </div>

      {/* Target Job Match Card */}
      <Card className="border-rose-500/30 bg-rose-500/5">
        <CardHeader className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-rose-400" />
              <CardTitle className="text-xl font-bold text-white">Full Stack Engineer</CardTitle>
              <Badge variant="rose">TechScale Solutions</Badge>
            </div>
            <div className="text-right">
              <span className="text-2xl font-extrabold text-rose-400">76%</span>
              <span className="text-xs text-gray-400 block">Job Match</span>
            </div>
          </div>
          <CardDescription>Target salary: ₹8–10 LPA • Location: Bangalore / Remote</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-xs">
          {/* Skill Requirements Matrix */}
          <div className="space-y-3">
            <h4 className="font-bold text-gray-200 uppercase tracking-wider text-[11px]">
              Extracted Skill Comparison (Job Requirements vs Student Skills)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-[#0B101D] border border-[#1E273A] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-gray-100 font-semibold">React</span>
                </div>
                <Badge variant="emerald">Matching (78%)</Badge>
              </div>

              <div className="p-3 rounded-lg bg-[#0B101D] border border-[#1E273A] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span className="text-gray-100 font-semibold">Node.js</span>
                </div>
                <Badge variant="amber">Needs Improvement (52%)</Badge>
              </div>

              <div className="p-3 rounded-lg bg-[#0B101D] border border-[#1E273A] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-gray-100 font-semibold">PostgreSQL</span>
                </div>
                <Badge variant="emerald">Matching (68%)</Badge>
              </div>

              <div className="p-3 rounded-lg bg-[#0B101D] border border-[#1E273A] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span className="text-gray-100 font-semibold">Docker</span>
                </div>
                <Badge variant="rose">Missing (31%)</Badge>
              </div>
            </div>
          </div>

          {/* Action Trigger */}
          <div className="flex items-center justify-between pt-4 border-t border-[#1B2335]">
            <p className="text-gray-400">
              Missing 2 target skills: <strong className="text-gray-200">Docker</strong> & <strong className="text-gray-200">AWS</strong>
            </p>

            <Link href="/roadmap">
              <Button variant="primary" size="sm" className="gap-2 font-semibold">
                Bridge Skill Gap in Roadmap <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
