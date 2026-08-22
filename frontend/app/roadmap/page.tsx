'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStudent } from '@/lib/context/student-context';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Map, CheckCircle2, Clock, Zap, Sparkles, ArrowRight, ShieldAlert } from 'lucide-react';

export default function RoadmapPage() {
  const { stages, toggleModuleStatus, adaptRoadmapForSkill } = useStudent();
  const [adaptedNotice, setAdaptedNotice] = useState(false);

  const handleAdapt = () => {
    adaptRoadmapForSkill('Node.js');
    setAdaptedNotice(true);
    setTimeout(() => setAdaptedNotice(false), 4000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1B2335] pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Map className="w-6 h-6 text-blue-400" /> Dynamic Learning Roadmap
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Personalized stage-based roadmap adapting in real-time to your interview scores, project milestones, and job matches.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={handleAdapt}
          className="gap-2 border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
        >
          <Sparkles className="w-4 h-4 text-purple-400" /> Adapt Roadmap from AI Evaluation
        </Button>
      </div>

      {adaptedNotice && (
        <Card className="border-purple-500/40 bg-purple-500/10 text-purple-200 text-xs flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-purple-400 shrink-0" />
          <span>
            <strong>AI Adaptation Triggered!</strong> Evaluated Node.js as a high-priority gap from mock interview results. Node.js REST API module has been promoted to CRITICAL priority!
          </span>
        </Card>
      )}

      {/* Stage Timeline Flow */}
      <div className="space-y-8 relative">
        <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-[#1B2335] -z-0 hidden md:block" />

        {stages.map((stage, sIdx) => (
          <div key={sIdx} className="relative z-10 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#0F1626] border border-[#1F293D] flex items-center justify-center font-bold text-blue-400 text-sm shadow-md">
                0{sIdx + 1}
              </div>
              <h2 className="text-lg font-bold text-gray-100 tracking-tight">{stage.stage_name}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-0 md:pl-16">
              {stage.modules.map((mod) => (
                <Card
                  key={mod.id}
                  className={`transition-all ${
                    mod.status === 'completed'
                      ? 'border-emerald-500/30 bg-emerald-500/5'
                      : mod.priority === 'CRITICAL'
                      ? 'border-rose-500/40 bg-rose-500/5'
                      : ''
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-gray-100">{mod.title}</h3>
                          {mod.priority && (
                            <Badge variant={mod.priority === 'CRITICAL' ? 'rose' : 'amber'}>
                              {mod.priority}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 flex items-center gap-3">
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {mod.time}</span>
                          <span>• Difficulty: {mod.difficulty}</span>
                        </p>
                      </div>

                      <button
                        onClick={() => toggleModuleStatus(mod.id)}
                        className={`p-2 rounded-lg border transition-colors ${
                          mod.status === 'completed'
                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                            : 'bg-gray-800 text-gray-400 border-gray-700 hover:text-gray-200'
                        }`}
                        title="Toggle Completion"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#1B2335]">
                      <div className="flex flex-wrap gap-1">
                        {mod.skills?.map((sk, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-gray-800 text-gray-300">
                            {sk}
                          </span>
                        ))}
                      </div>

                      <Link href={`/roadmap/${mod.id}`}>
                        <Button variant="ghost" size="sm" className="text-xs text-blue-400 gap-1 p-0 hover:bg-transparent">
                          Details <ArrowRight className="w-3 h-3" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
