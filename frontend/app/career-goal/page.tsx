'use client';

import React, { useState } from 'react';
import { useStudent } from '@/lib/context/student-context';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { Target, Sparkles, AlertCircle, CheckCircle2, TrendingUp, Compass } from 'lucide-react';

export default function CareerGoalPage() {
  const { profile, updateCareerGoal } = useStudent();
  const [targetRole, setTargetRole] = useState(profile.role);
  const [targetSalary, setTargetSalary] = useState(profile.target_salary);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setTimeout(() => {
      updateCareerGoal(targetRole, targetSalary);
      setIsAnalyzing(false);
    }, 1200);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1B2335] pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Target className="w-6 h-6 text-blue-400" /> AI Career Goal Analyzer
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Define your dream job targets. Our AI evaluates market requirements against your live skill baseline.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Inputs */}
        <Card className="lg:col-span-1 border-blue-500/20">
          <CardHeader>
            <CardTitle className="text-base font-bold text-gray-100 flex items-center gap-2">
              <Compass className="w-4 h-4 text-blue-400" /> Target Parameters
            </CardTitle>
            <CardDescription>Adjust your target profile</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAnalyze} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-gray-300 font-medium">Target Role</label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-gray-300 font-medium">Target Salary Expectation</label>
                <input
                  type="text"
                  value={targetSalary}
                  onChange={(e) => setTargetSalary(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-gray-300 font-medium">Target Industry</label>
                <input
                  type="text"
                  defaultValue="SaaS & FinTech"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-gray-300 font-medium">Daily Dedicated Study (Hours)</label>
                <input
                  type="number"
                  defaultValue={3}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-blue-500"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full gap-2 mt-4 font-semibold"
                disabled={isAnalyzing}
              >
                {isAnalyzing ? (
                  <>Analyzing Goal...</>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> Re-Analyze Career Goal
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* AI Analysis Output */}
        <div className="lg:col-span-2 space-y-6">
          {/* Target Candidate Requirements */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-bold text-gray-100">
                Current vs Target Skill Matrix
              </CardTitle>
              <CardDescription>
                AI comparison between student baseline and market demands for {profile.role}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 rounded-lg bg-[#0B101D] border border-[#1E273A] space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-gray-100">React Frontend Development</span>
                  <span className="text-emerald-400">Current: 78% / Required: 85% (Close)</span>
                </div>
                <Progress value={78} color="bg-emerald-500" />
              </div>

              <div className="p-3 rounded-lg bg-[#0B101D] border border-[#1E273A] space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-gray-100">Node.js API Architecture</span>
                  <span className="text-rose-400">Current: 52% / Required: 80% (Critical Gap)</span>
                </div>
                <Progress value={52} color="bg-rose-500" />
              </div>

              <div className="p-3 rounded-lg bg-[#0B101D] border border-[#1E273A] space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-gray-100">PostgreSQL Schema & Query Optimization</span>
                  <span className="text-amber-400">Current: 68% / Required: 75% (Moderate Gap)</span>
                </div>
                <Progress value={68} color="bg-amber-500" />
              </div>

              <div className="p-3 rounded-lg bg-[#0B101D] border border-[#1E273A] space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-gray-100">Docker Containerization</span>
                  <span className="text-rose-400">Current: 31% / Required: 65% (Critical Gap)</span>
                </div>
                <Progress value={31} color="bg-rose-500" />
              </div>
            </CardContent>
          </Card>

          {/* Actionable Strategy */}
          <Card className="border-emerald-500/20 bg-emerald-500/5">
            <CardHeader>
              <CardTitle className="text-base font-bold text-emerald-300 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" /> Recommended 4-Pillar Career Strategy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs text-gray-200">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <p><strong>1. Learning Priority:</strong> Focus 60% of daily study time on Node.js REST API architecture and middleware.</p>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <p><strong>2. Project Execution:</strong> Build a containerized SaaS backend featuring Docker Compose and PostgreSQL query indexing.</p>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <p><strong>3. Interview Preparation:</strong> Practice technical backend questions on database connection pooling and caching.</p>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <p><strong>4. Resume Refinement:</strong> Add quantified performance metrics for backend REST endpoints to boost ATS score above 90%.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
