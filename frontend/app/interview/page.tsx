'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Mic, Play, Sparkles, Trophy, Award, Clock } from 'lucide-react';

export default function InterviewHubPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1B2335] pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Mic className="w-6 h-6 text-amber-400" /> AI Interview Coach & Adaptive Simulator
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Simulate technical, HR, and system design interviews. The AI dynamically adapts question difficulty based on your depth of response.
          </p>
        </div>

        <Link href="/interview/start">
          <Button variant="primary" size="sm" className="gap-2 bg-amber-600 hover:bg-amber-500 shadow-amber-500/20 font-semibold">
            <Play className="w-4 h-4" /> Start Mock Interview
          </Button>
        </Link>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-amber-500/30 bg-amber-500/5">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-amber-300">Average Interview Score</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            <p className="text-3xl font-extrabold text-white">64%</p>
            <p className="text-[10px] text-gray-400">Technical depth needs improvement</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-gray-300">Sessions Completed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            <p className="text-3xl font-extrabold text-white">4 Sessions</p>
            <p className="text-[10px] text-gray-400">Tested on React, Node.js & PostgreSQL</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-gray-300">Adaptive Difficulty</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            <p className="text-3xl font-extrabold text-blue-400">Medium → Hard</p>
            <p className="text-[10px] text-gray-400">Escalates when answers show high depth</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Sessions List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-bold text-gray-100">Past Interview Sessions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 rounded-lg bg-[#0B101D] border border-[#1E273A] flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-gray-100 text-sm">Full Stack Technical Mock #4</h4>
                <Badge variant="amber">Score: 64%</Badge>
                <Badge variant="blue">Medium</Badge>
              </div>
              <p className="text-xs text-gray-400 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" /> 15 mins • Tested PostgreSQL connection pooling & REST APIs
              </p>
            </div>

            <Link href="/interview/sess-101">
              <Button variant="outline" size="sm" className="text-xs">
                Resume Room
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
