'use client';

import React, { createContext, useContext, useState } from 'react';
import { initialStudentProfile, initialSkills, initialRoadmapStages, StudentProfile, SkillItem } from '../mock-data';

interface StudentContextType {
  profile: StudentProfile;
  skills: SkillItem[];
  stages: typeof initialRoadmapStages;
  updateCareerGoal: (newRole: string, newSalary: string) => void;
  toggleModuleStatus: (moduleId: string) => void;
  updateSkillScore: (skillName: string, delta: number) => void;
  adaptRoadmapForSkill: (skillName: string) => void;
  recalculateReadiness: () => void;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export function StudentProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<StudentProfile>(initialStudentProfile);
  const [skills, setSkills] = useState<SkillItem[]>(initialSkills);
  const [stages, setStages] = useState(initialRoadmapStages);

  const updateCareerGoal = (newRole: string, newSalary: string) => {
    setProfile(prev => ({
      ...prev,
      role: newRole,
      target_salary: newSalary,
      next_best_action: `Complete ${newRole} roadmap modules`
    }));
  };

  const updateSkillScore = (skillName: string, delta: number) => {
    setSkills(prev =>
      prev.map(s => {
        if (s.name.toLowerCase() === skillName.toLowerCase()) {
          const newScore = Math.min(100, Math.max(0, s.current_score + delta));
          return {
            ...s,
            current_score: newScore,
            confidence: Math.min(100, s.confidence + 5),
            evidence_count: s.evidence_count + 1
          };
        }
        return s;
      })
    );
    recalculateReadiness();
  };

  const toggleModuleStatus = (moduleId: string) => {
    setStages(prevStages =>
      prevStages.map(stage => ({
        ...stage,
        modules: stage.modules.map(mod => {
          if (mod.id === moduleId) {
            const nextStatus = mod.status === 'completed' ? 'not_started' : 'completed';
            // If completed, boost related skills
            if (nextStatus === 'completed' && mod.skills) {
              mod.skills.forEach(sk => updateSkillScore(sk, 10));
            }
            return { ...mod, status: nextStatus };
          }
          return mod;
        })
      }))
    );
  };

  const adaptRoadmapForSkill = (skillName: string) => {
    setStages(prevStages =>
      prevStages.map(stage => ({
        ...stage,
        modules: stage.modules.map(mod => {
          if (mod.skills?.some(s => s.toLowerCase() === skillName.toLowerCase())) {
            return { ...mod, priority: 'CRITICAL', status: 'in_progress' };
          }
          return mod;
        })
      }))
    );
    setProfile(prev => ({
      ...prev,
      next_best_action: `Prioritize ${skillName} in your Dynamic Roadmap`
    }));
  };

  const recalculateReadiness = () => {
    const avgSkill = skills.reduce((acc, curr) => acc + curr.current_score, 0) / (skills.length || 1);
    const newReadiness = Math.round(avgSkill * 0.5 + 35);
    setProfile(prev => ({
      ...prev,
      readiness_score: Math.min(98, newReadiness)
    }));
  };

  return (
    <StudentContext.Provider
      value={{
        profile,
        skills,
        stages,
        updateCareerGoal,
        toggleModuleStatus,
        updateSkillScore,
        adaptRoadmapForSkill,
        recalculateReadiness
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within a StudentProvider');
  }
  return context;
}
