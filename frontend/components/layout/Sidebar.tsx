'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Target, 
  Map, 
  FolderGit2, 
  FileText, 
  Mic, 
  Briefcase, 
  Award, 
  Layers,
  Settings,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Career Goal', href: '/career-goal', icon: Target },
  { name: 'Roadmap', href: '/roadmap', icon: Map },
  { name: 'Projects', href: '/projects', icon: FolderGit2 },
  { name: 'Resume Builder', href: '/resume', icon: FileText },
  { name: 'Interview Coach', href: '/interview', icon: Mic },
  { name: 'Job Analyzer', href: '/jobs', icon: Briefcase },
  { name: 'Readiness Score', href: '/readiness', icon: Award },
  { name: 'Skills Matrix', href: '/skills', icon: Layers },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-[#0B0F19] border-r border-[#1B2335] flex flex-col justify-between z-30">
      <div>
        {/* Brand Logo */}
        <div className="h-16 px-6 flex items-center gap-3 border-b border-[#1B2335]">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-base text-gray-100 tracking-tight flex items-center gap-1.5">
              CareerForge <span className="text-xs px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 font-mono">AI</span>
            </h1>
            <p className="text-[10px] text-gray-400">Career Operating System</p>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
                  isActive
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 font-semibold'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-[#131B2E]'
                )}
              >
                <Icon className={cn('w-4 h-4', isActive ? 'text-blue-400' : 'text-gray-400')} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Profile Mini Card */}
      <div className="p-4 border-t border-[#1B2335]">
        <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#111726] border border-[#1E273A]">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 font-semibold flex items-center justify-center text-xs">
            AK
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-medium text-gray-200 truncate">Alex Kumar</p>
            <p className="text-[10px] text-gray-400 truncate">Targeting ₹8–10 LPA</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
