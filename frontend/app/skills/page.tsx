'use client';

import React, { useState } from 'react';
import { useStudent } from '@/lib/context/student-context';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { Layers, ShieldCheck, FileCheck, FolderGit2, Mic, Eye, X } from 'lucide-react';

export default function SharedSkillsPage() {
  const { skills } = useStudent();
  const [selectedSkill, setSelectedSkill] = useState<any>(null);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1B2335] pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Layers className="w-6 h-6 text-blue-400" /> Central Shared Skill Intelligence
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Single unified skill matrix shared across all 8 features. Evidence from assessments, projects, interviews, and job analyses continuously update these scores.
          </p>
        </div>
      </div>

      {/* Skills Table Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((s) => (
          <Card key={s.id} className="hover:border-blue-500/40 transition-colors">
            <CardHeader className="space-y-2">
              <div className="flex items-center justify-between">
                <Badge variant={s.priority === 'CRITICAL' ? 'rose' : s.priority === 'HIGH' ? 'amber' : 'blue'}>
                  {s.priority}
                </Badge>
                <span className="text-[10px] text-gray-400 font-mono">Category: {s.category}</span>
              </div>
              <CardTitle className="text-lg font-bold text-white">{s.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span className="text-gray-300">Current Level</span>
                  <span className="text-blue-400">{s.current_score}% / Target: {s.target_score}%</span>
                </div>
                <Progress value={s.current_score} color={s.current_score < 40 ? 'bg-rose-500' : s.current_score < 65 ? 'bg-amber-500' : 'bg-emerald-500'} />
              </div>

              <div className="flex items-center justify-between text-gray-400 pt-2 border-t border-[#1B2335]">
                <span>Confidence: <strong className="text-gray-200">{s.confidence}%</strong></span>
                <span>Verified Evidences: <strong className="text-emerald-400">{s.evidence_count}</strong></span>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedSkill(s)}
                className="w-full text-xs gap-2"
              >
                <Eye className="w-3.5 h-3.5" /> View Evidence Lineage
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Evidence Lineage Modal */}
      {selectedSkill && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0D1322] border border-[#1F293D] rounded-2xl max-w-lg w-full p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#1F293D] pb-3">
              <div>
                <h3 className="text-lg font-bold text-white">{selectedSkill.name} Skill Evidence</h3>
                <p className="text-xs text-gray-400">Tracked source lineage from your activities</p>
              </div>
              <button onClick={() => setSelectedSkill(null)} className="p-1 rounded text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-[#080B11] border border-gray-800 flex items-start gap-3">
                <FolderGit2 className="w-4 h-4 text-emerald-400 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-200">Project Milestone Submission</p>
                  <p className="text-[11px] text-gray-400">Expense Management SaaS Platform milestone completed (+10% impact)</p>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#080B11] border border-gray-800 flex items-start gap-3">
                <Mic className="w-4 h-4 text-amber-400 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-200">Technical Mock Interview #4</p>
                  <p className="text-[11px] text-gray-400">Evaluated depth on PostgreSQL architecture (+5% confidence)</p>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#080B11] border border-gray-800 flex items-start gap-3">
                <FileCheck className="w-4 h-4 text-blue-400 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-200">Roadmap Checkpoint</p>
                  <p className="text-[11px] text-gray-400">React Frontend Mastery module marked complete (+10% score)</p>
                </div>
              </div>
            </div>

            <Button variant="secondary" size="sm" onClick={() => setSelectedSkill(null)} className="w-full">
              Close Lineage View
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
