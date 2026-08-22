'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStudent } from '@/lib/context/student-context';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ArrowLeft, CheckCircle2, Github, ExternalLink, Sparkles, Code2 } from 'lucide-react';

export default function ProjectWorkspacePage() {
  const { updateSkillScore } = useStudent();
  const [milestones, setMilestones] = useState([
    { id: 'm1', title: 'Database Schema & Migration Setup', completed: true },
    { id: 'm2', title: 'Authentication & JWT Middleware API', completed: true },
    { id: 'm3', title: 'Real-time Event WebSockets Server', completed: false },
    { id: 'm4', title: 'React Frontend Dashboard Integration', completed: false }
  ]);
  const [githubUrl, setGithubUrl] = useState('https://github.com/alexkumar/task-analytics-engine');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedEvidence, setSubmittedEvidence] = useState(false);

  const toggleMilestone = (id: string) => {
    setMilestones(prev =>
      prev.map(m => {
        if (m.id === id) {
          const nextState = !m.completed;
          if (nextState) {
            updateSkillScore('Node.js', 5);
            updateSkillScore('PostgreSQL', 5);
          }
          return { ...m, completed: nextState };
        }
        return m;
      })
    );
  };

  const handleEvidenceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedEvidence(true);
      updateSkillScore('Node.js', 10);
    }, 1000);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <Link href="/projects" className="inline-flex items-center gap-2 text-xs text-blue-400 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Projects
      </Link>

      <Card className="border-emerald-500/20">
        <CardHeader className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="emerald">Intermediate • 24 Hours</Badge>
            <Badge variant="blue">Status: In Progress</Badge>
          </div>
          <CardTitle className="text-2xl font-bold text-white">
            Real-time Task & Team Analytics Engine
          </CardTitle>
          <CardDescription>
            A full-stack dashboard utilizing Node.js, Express, PostgreSQL, and React websockets for real-time team workflow management.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-sm text-gray-300">
          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'WebSockets', 'Docker'].map((tech, i) => (
              <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-[#0B101D] border border-[#1E273A] text-gray-200 font-mono">
                {tech}
              </span>
            ))}
          </div>

          {/* Interactive Milestones */}
          <div className="space-y-3">
            <h4 className="font-bold text-gray-100 flex items-center gap-2 text-xs uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Project Milestones & Skill Evidence
            </h4>
            <div className="space-y-2">
              {milestones.map((m) => (
                <div
                  key={m.id}
                  onClick={() => toggleMilestone(m.id)}
                  className={`p-3 rounded-lg border cursor-pointer flex items-center justify-between transition-colors ${
                    m.completed
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-[#0B101D] border-[#1E273A] text-gray-300 hover:border-gray-700'
                  }`}
                >
                  <span className="text-xs font-medium">{m.title}</span>
                  <CheckCircle2 className={`w-4 h-4 ${m.completed ? 'text-emerald-400' : 'text-gray-600'}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Evidence Submission Form */}
          <div className="p-4 rounded-xl bg-[#0B101D] border border-[#1E273A] space-y-4">
            <h4 className="font-bold text-gray-100 flex items-center gap-2 text-xs uppercase tracking-wider">
              <Code2 className="w-4 h-4 text-blue-400" /> Submit GitHub Repository / Evidence Link
            </h4>
            {submittedEvidence ? (
              <div className="p-3 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Evidence verified! Skill confidence score updated for Node.js & PostgreSQL (+10%).</span>
              </div>
            ) : (
              <form onSubmit={handleEvidenceSubmit} className="flex gap-3">
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg bg-[#080B11] border border-[#1E273A] text-xs text-gray-100 focus:outline-none focus:border-blue-500"
                  required
                />
                <Button type="submit" variant="primary" size="sm" disabled={isSubmitting} className="shrink-0">
                  {isSubmitting ? 'Evaluating Code...' : 'Submit Evidence'}
                </Button>
              </form>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
