export interface SkillItem {
  id: string;
  name: string;
  category: string;
  current_score: number;
  target_score: number;
  confidence: number;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  evidence_count: number;
  last_evaluated: string;
}

export interface StudentProfile {
  name: string;
  role: string;
  target_salary: string;
  target_location: string;
  daily_study_hours: number;
  readiness_score: number;
  next_best_action: string;
}

export const initialStudentProfile: StudentProfile = {
  name: 'Alex Kumar',
  role: 'Full Stack Developer',
  target_salary: '₹8–10 LPA',
  target_location: 'Bangalore / Remote',
  daily_study_hours: 3,
  readiness_score: 72,
  next_best_action: 'Complete Node.js API Fundamentals module'
};

export const initialSkills: SkillItem[] = [
  { id: 's1', name: 'React', category: 'Frontend', current_score: 78, target_score: 85, confidence: 82, priority: 'HIGH', evidence_count: 5, last_evaluated: '2026-08-20' },
  { id: 's2', name: 'JavaScript', category: 'Language', current_score: 72, target_score: 85, confidence: 78, priority: 'MEDIUM', evidence_count: 4, last_evaluated: '2026-08-19' },
  { id: 's3', name: 'Node.js', category: 'Backend', current_score: 52, target_score: 80, confidence: 55, priority: 'CRITICAL', evidence_count: 2, last_evaluated: '2026-08-21' },
  { id: 's4', name: 'PostgreSQL', category: 'Database', current_score: 68, target_score: 75, confidence: 70, priority: 'MEDIUM', evidence_count: 3, last_evaluated: '2026-08-18' },
  { id: 's5', name: 'Docker', category: 'DevOps', current_score: 31, target_score: 65, confidence: 35, priority: 'CRITICAL', evidence_count: 1, last_evaluated: '2026-08-15' },
  { id: 's6', name: 'AWS', category: 'Cloud', current_score: 22, target_score: 60, confidence: 25, priority: 'HIGH', evidence_count: 0, last_evaluated: '2026-08-10' }
];

export const initialRoadmapStages = [
  {
    stage_name: 'Foundations',
    modules: [
      { id: 'mod-1', title: 'Modern JavaScript & TypeScript', difficulty: 'Beginner', time: '8 hours', status: 'completed', skills: ['JavaScript', 'TypeScript'] },
      { id: 'mod-2', title: 'React Frontend Mastery', difficulty: 'Intermediate', time: '12 hours', status: 'completed', skills: ['React', 'Tailwind CSS'] }
    ]
  },
  {
    stage_name: 'Core Backend Skills',
    modules: [
      { id: 'mod-3', title: 'Node.js REST API Architecture', difficulty: 'Intermediate', time: '15 hours', status: 'in_progress', priority: 'CRITICAL', skills: ['Node.js', 'Express', 'REST API'] },
      { id: 'mod-4', title: 'PostgreSQL & Database Design', difficulty: 'Intermediate', time: '10 hours', status: 'not_started', priority: 'MEDIUM', skills: ['PostgreSQL', 'SQL', 'ORMs'] }
    ]
  },
  {
    stage_name: 'DevOps & Deployment',
    modules: [
      { id: 'mod-5', title: 'Docker & Containerization', difficulty: 'Advanced', time: '10 hours', status: 'not_started', priority: 'HIGH', skills: ['Docker', 'Docker Compose'] },
      { id: 'mod-6', title: 'AWS Cloud Services', difficulty: 'Advanced', time: '12 hours', status: 'not_started', priority: 'HIGH', skills: ['AWS EC2', 'S3'] }
    ]
  }
];
