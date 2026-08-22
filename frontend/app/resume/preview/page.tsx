'use client';

import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, Printer, Download } from 'lucide-react';

export default function ResumePreviewPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <Link href="/resume" className="inline-flex items-center gap-2 text-xs text-blue-400 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Resume Dashboard
        </Link>

        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={() => window.print()} className="gap-2">
            <Printer className="w-4 h-4" /> Print / Export PDF
          </Button>
        </div>
      </div>

      {/* Styled Printable Resume Document */}
      <Card className="bg-white text-gray-900 p-10 font-sans shadow-2xl rounded-lg space-y-6">
        <div className="border-b pb-4 border-gray-200 space-y-1 text-center">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">ALEX KUMAR</h1>
          <p className="text-xs text-gray-600">
            Bangalore, India • alex.kumar@example.com • +91 98765 43210 • github.com/alexkumar
          </p>
        </div>

        <div className="space-y-1">
          <h2 className="text-xs font-bold text-blue-700 uppercase tracking-wider border-b border-gray-200 pb-1">
            Professional Summary
          </h2>
          <p className="text-xs text-gray-700 leading-relaxed">
            Results-driven Full Stack Software Engineer with expertise in modern Web applications, React, Node.js, and database design. Proven track record building production-ready projects and optimizing backend performance.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xs font-bold text-blue-700 uppercase tracking-wider border-b border-gray-200 pb-1">
            Technical Skills
          </h2>
          <p className="text-xs text-gray-700">
            <strong>Languages & Frameworks:</strong> JavaScript (ES6+), TypeScript, React, Node.js, Express, HTML5, CSS3, Tailwind CSS<br />
            <strong>Databases & DevOps:</strong> PostgreSQL, SQL, Redis, Git, GitHub, Docker (Learning), RESTful APIs
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xs font-bold text-blue-700 uppercase tracking-wider border-b border-gray-200 pb-1">
            Key Projects
          </h2>
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-gray-900">
              <span>Real-time Task & Team Analytics Engine</span>
              <span>Dec 2025 – Present</span>
            </div>
            <ul className="list-disc list-inside text-xs text-gray-700 space-y-0.5">
              <li>Architected a full-stack workflow dashboard using Node.js, Express, PostgreSQL, and React WebSockets.</li>
              <li>Engineered PostgreSQL indexes, accelerating analytics query speeds under concurrent database loads.</li>
            </ul>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xs font-bold text-blue-700 uppercase tracking-wider border-b border-gray-200 pb-1">
            Education
          </h2>
          <div className="flex justify-between text-xs font-semibold text-gray-900">
            <span>B.Tech in Computer Science & Engineering</span>
            <span>2022 – 2026</span>
          </div>
          <p className="text-xs text-gray-600">National Institute of Technology • CGPA: 8.6 / 10.0</p>
        </div>
      </Card>
    </div>
  );
}
