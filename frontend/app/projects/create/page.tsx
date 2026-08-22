'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, Sparkles, FolderGit2 } from 'lucide-react';

export default function ProjectCreateWizardPage() {
  const router = useRouter();
  const [targetRole, setTargetRole] = useState('Full Stack Developer');
  const [preferredTech, setPreferredTech] = useState('Node.js, PostgreSQL, Docker');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      router.push('/projects/proj-1');
    }, 1500);
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <Link href="/projects" className="inline-flex items-center gap-2 text-xs text-blue-400 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Projects
      </Link>

      <Card className="border-emerald-500/20">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" /> AI Project Generator Wizard
          </CardTitle>
          <CardDescription>
            Specify your technical focus. Our AI will craft an architecture spec, user stories, user milestones, and evaluation rubric.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleGenerate} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-gray-300 font-medium">Target Role</label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-gray-300 font-medium">Focus Skills / Technologies</label>
              <input
                type="text"
                value={preferredTech}
                onChange={(e) => setPreferredTech(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-gray-300 font-medium">Difficulty Level</label>
              <select className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-emerald-500">
                <option value="Intermediate">Intermediate (Recommended)</option>
                <option value="Advanced">Advanced (Production Ready)</option>
                <option value="Beginner">Beginner</option>
              </select>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full gap-2 mt-4 font-semibold bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20"
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>Building Project Spec...</>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Generate Custom Project Spec
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
