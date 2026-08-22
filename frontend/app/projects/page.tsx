'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { FolderGit2, Plus, ArrowRight, Github, ExternalLink, CheckCircle2 } from 'lucide-react';

export default function ProjectsPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1B2335] pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FolderGit2 className="w-6 h-6 text-emerald-400" /> AI Project Generator & Evidence Center
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Build tailored portfolio projects targeting your exact skill gaps. Submitting code evidence boosts your skill confidence.
          </p>
        </div>

        <Link href="/projects/create">
          <Button variant="primary" size="sm" className="gap-2 font-semibold">
            <Plus className="w-4 h-4" /> Generate New Project
          </Button>
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-emerald-500/30 bg-emerald-500/5">
          <CardHeader className="space-y-2">
            <div className="flex items-center justify-between">
              <Badge variant="emerald">Intermediate • 24 Hours</Badge>
              <Badge variant="blue">In Progress</Badge>
            </div>
            <CardTitle className="text-lg font-bold text-white">
              Real-time Task & Team Analytics Engine
            </CardTitle>
            <CardDescription>
              A full-stack dashboard utilizing Node.js, Express, PostgreSQL, and React websockets for real-time team workflow management.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'WebSockets'].map((tech, i) => (
                <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-gray-800 text-gray-300 font-mono">
                  {tech}
                </span>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-[#0B101D] border border-[#1E273A] space-y-2 text-xs">
              <div className="flex items-center justify-between text-gray-300">
                <span>Milestones Completed:</span>
                <span className="text-emerald-400 font-bold">2 of 4 (50%)</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-gray-800 overflow-hidden">
                <div className="h-full bg-emerald-500 w-1/2 rounded-full" />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white">
                  <Github className="w-4 h-4" />
                </a>
                <a href="https://vercel.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <Link href="/projects/proj-1">
                <Button variant="ghost" size="sm" className="text-xs text-emerald-400 gap-1 p-0">
                  Workspace <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Second project */}
        <Card>
          <CardHeader className="space-y-2">
            <div className="flex items-center justify-between">
              <Badge variant="blue">Intermediate • 18 Hours</Badge>
              <Badge variant="emerald">Completed</Badge>
            </div>
            <CardTitle className="text-lg font-bold text-white">
              Expense Management SaaS Platform
            </CardTitle>
            <CardDescription>
              Full-stack multi-tenant financial tracking web app built with React, JWT Auth, and PostgreSQL database queries.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {['React', 'Node.js', 'PostgreSQL', 'JWT'].map((tech, i) => (
                <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-gray-800 text-gray-300 font-mono">
                  {tech}
                </span>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-[#0B101D] border border-[#1E273A] space-y-2 text-xs">
              <div className="flex items-center justify-between text-gray-300">
                <span>Evaluation Score:</span>
                <span className="text-emerald-400 font-bold">88% (Verified Evidence)</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-gray-800 overflow-hidden">
                <div className="h-full bg-emerald-500 w-full rounded-full" />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <Github className="w-4 h-4 text-gray-400" />
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </div>

              <Link href="/projects/proj-2">
                <Button variant="ghost" size="sm" className="text-xs text-gray-400 gap-1 p-0">
                  View Spec <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
