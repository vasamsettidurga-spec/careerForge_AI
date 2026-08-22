'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, Sparkles, Check, Save } from 'lucide-react';

export default function ResumeEditorPage() {
  const [summary, setSummary] = useState(
    'Passionate Full Stack Software Engineer with expertise in modern Web applications, React, Node.js, and database design. Proven track record building production-ready projects and optimizing backend performance.'
  );
  const [bullet1, setBullet1] = useState('Built 15+ responsive React UI components using Tailwind CSS.');
  const [bullet2, setBullet2] = useState('Optimized web performance, reducing initial load time by 28%.');
  const [isEnhancing, setIsEnhancing] = useState(false);

  const handleImproveSummary = () => {
    setIsEnhancing(true);
    setTimeout(() => {
      setSummary(
        'Results-driven Full Stack Engineer with strong proficiency in React, Node.js, and PostgreSQL. Experienced in architecting scalable web applications, reducing API latencies, and implementing modern UI component libraries.'
      );
      setIsEnhancing(false);
    }, 1000);
  };

  const handleQuantifyBullet = () => {
    setIsEnhancing(true);
    setTimeout(() => {
      setBullet1(
        'Engineered 15+ production React UI components utilizing Tailwind CSS, boosting user engagement metrics by 32% and accelerating page render speeds.'
      );
      setIsEnhancing(false);
    }, 1000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <Link href="/resume" className="inline-flex items-center gap-2 text-xs text-blue-400 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Resume Dashboard
        </Link>

        <Link href="/resume/preview">
          <Button variant="primary" size="sm" className="gap-2 bg-purple-600 hover:bg-purple-500">
            <Save className="w-4 h-4" /> Save & Preview Resume
          </Button>
        </Link>
      </div>

      <Card className="border-purple-500/20">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" /> Interactive AI Resume Section Editor
          </CardTitle>
          <CardDescription>
            Edit sections and click AI enhancement buttons to automatically improve wording, quantify achievements, and inject ATS keywords.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-xs">
          {/* Professional Summary */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-gray-200 font-bold text-sm">Professional Summary</label>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleImproveSummary}
                disabled={isEnhancing}
                className="text-xs text-purple-400 gap-1 p-0 hover:bg-transparent"
              >
                <Sparkles className="w-3.5 h-3.5" /> AI Improve Summary
              </Button>
            </div>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 text-xs focus:outline-none focus:border-purple-500 leading-relaxed"
            />
          </div>

          {/* Experience Bullets */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-gray-200 font-bold text-sm">Experience Bullets (WebTech Labs Intern)</label>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleQuantifyBullet}
                disabled={isEnhancing}
                className="text-xs text-purple-400 gap-1 p-0 hover:bg-transparent"
              >
                <Sparkles className="w-3.5 h-3.5" /> AI Quantify Achievements
              </Button>
            </div>

            <div className="space-y-2">
              <input
                type="text"
                value={bullet1}
                onChange={(e) => setBullet1(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-purple-500"
              />
              <input
                type="text"
                value={bullet2}
                onChange={(e) => setBullet2(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0B101D] border border-[#1E273A] text-gray-100 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
