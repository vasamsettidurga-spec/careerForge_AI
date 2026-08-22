'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useStudent } from '@/lib/context/student-context';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ArrowLeft, CheckCircle2, BookOpen, Sparkles, Layers } from 'lucide-react';

export default function ModuleDetailPage() {
  const params = useParams();
  const { stages, toggleModuleStatus } = useStudent();

  let targetMod: any = null;
  for (const stage of stages) {
    const found = stage.modules.find(m => m.id === params.id);
    if (found) {
      targetMod = found;
      break;
    }
  }

  if (!targetMod) {
    targetMod = {
      id: params.id || 'mod-3',
      title: 'Node.js REST API Architecture',
      difficulty: 'Intermediate',
      time: '15 hours',
      status: 'in_progress',
      skills: ['Node.js', 'Express', 'REST API']
    };
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <Link href="/roadmap" className="inline-flex items-center gap-2 text-xs text-blue-400 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Roadmap
      </Link>

      <Card className="border-blue-500/20">
        <CardHeader className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="blue">{targetMod.difficulty}</Badge>
            <Button
              variant={targetMod.status === 'completed' ? 'secondary' : 'primary'}
              size="sm"
              onClick={() => toggleModuleStatus(targetMod.id)}
              className="gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              {targetMod.status === 'completed' ? 'Mark Incomplete' : 'Mark Module Complete'}
            </Button>
          </div>
          <CardTitle className="text-2xl font-bold text-white">{targetMod.title}</CardTitle>
          <CardDescription>Estimated Time: {targetMod.time} • Focus Skills: {targetMod.skills?.join(', ')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-sm text-gray-300">
          <div className="p-4 rounded-lg bg-[#0B101D] border border-[#1E273A] space-y-2">
            <h4 className="font-semibold text-gray-100 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-400" /> Module Overview & Objectives
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              In this module, you will master backend REST API architecture using Node.js and Express. You'll learn to structure clean controllers, implement JWT middleware authentication, handle error tracebacks, and configure PostgreSQL connection pools.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-gray-100 flex items-center gap-2 text-xs">
              <Layers className="w-4 h-4 text-emerald-400" /> Key Learning Checkpoints
            </h4>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded bg-gray-900/60 border border-gray-800 flex items-center justify-between">
                <span>1. Express Routing & Middleware Pipeline</span>
                <Badge variant="emerald">Covered</Badge>
              </div>
              <div className="p-3 rounded bg-gray-900/60 border border-gray-800 flex items-center justify-between">
                <span>2. PostgreSQL Connection Pooling & Indexing</span>
                <Badge variant="amber">In Progress</Badge>
              </div>
              <div className="p-3 rounded bg-gray-900/60 border border-gray-800 flex items-center justify-between">
                <span>3. JWT Authentication & Refresh Tokens</span>
                <Badge variant="gray">Up Next</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
