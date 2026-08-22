'use client';

import React from 'react';
import { useStudent } from '@/lib/context/student-context';
import { Award, Zap, Bell } from 'lucide-react';
import { Badge } from '../ui/Badge';

export function Header() {
  const { profile } = useStudent();

  return (
    <header className="h-16 ml-64 bg-[#080B11]/80 backdrop-blur-md border-b border-[#1B2335] px-8 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-400 font-medium">Target Role:</span>
        <Badge variant="blue" className="text-xs px-3 py-1 font-semibold">
          {profile.role}
        </Badge>
        <span className="text-xs text-gray-400 font-medium">Target: {profile.target_salary}</span>
      </div>

      <div className="flex items-center gap-6">
        {/* Readiness Meter Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
          <Award className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-semibold text-gray-200">
            Readiness: <span className="text-blue-400 font-bold">{profile.readiness_score}%</span>
          </span>
        </div>

        {/* Daily Study Goal */}
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <Zap className="w-4 h-4 text-amber-400" />
          <span>{profile.daily_study_hours}h daily goal</span>
        </div>

        {/* Notification indicator */}
        <button className="p-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-[#111726] transition-colors">
          <Bell className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
