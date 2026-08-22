'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { ArrowLeft, FileText, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function ResumeAnalysisPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <Link href="/resume" className="inline-flex items-center gap-2 text-xs text-blue-400 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Resume Dashboard
      </Link>

      <Card className="border-purple-500/20">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-400" /> Comprehensive ATS & Keyword Analysis
          </CardTitle>
          <CardDescription>Target Role: Full Stack Developer • Target Industry: SaaS & FinTech</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-xs text-gray-300">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-[#0B101D] border border-[#1E273A] space-y-2">
              <span className="text-gray-400">ATS Pass Likelihood</span>
              <p className="text-2xl font-bold text-emerald-400">High (88%)</p>
              <Progress value={88} color="bg-emerald-500" />
            </div>

            <div className="p-4 rounded-lg bg-[#0B101D] border border-[#1E273A] space-y-2">
              <span className="text-gray-400">Section Completeness</span>
              <p className="text-2xl font-bold text-blue-400">Complete (92%)</p>
              <Progress value={92} color="bg-blue-500" />
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-gray-100 flex items-center gap-2 text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Present Target Keywords
            </h4>
            <div className="flex flex-wrap gap-2">
              {['React', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'SQL', 'REST API', 'Tailwind CSS', 'Git'].map((kw, i) => (
                <Badge key={i} variant="emerald">{kw}</Badge>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-gray-100 flex items-center gap-2 text-xs">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Missing Target Keywords
            </h4>
            <div className="flex flex-wrap gap-2">
              {['Docker Containerization', 'CI/CD Pipeline', 'AWS EC2 / S3', 'Redis Caching', 'Microservices'].map((kw, i) => (
                <Badge key={i} variant="amber">{kw}</Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
