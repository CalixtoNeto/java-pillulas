export type LessonCategory = 'Fundamentos' | 'Performance' | 'Concorrência' | 'Exceptions';
export type LessonLevel = 'Iniciante' | 'Intermediário' | 'Avançado';

export interface Lesson {
  id: number;
  title: string;
  category: LessonCategory;
  level: LessonLevel;
  explanation: string;
  codeSnippet: string;
  correctAnswer: string;
}

export interface UserProgress {
  id: number;
  lessonId: number;
  score: number;
  attempts: number;
  completed: boolean;
}

export interface Badge {
  id: number;
  name: string;
  description: string;
}

export interface DashboardSummary {
  trails: string[];
  progress: number;
  xp: number;
  badges: Badge[];
  streak: number;
}
