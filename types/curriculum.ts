export type GradeLevel = 5 | 6 | 7 | 8;

export interface LessonSection {
  heading: string;
  content: string;
  dailyExample: string;
}

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface ExamScenario {
  id: string;
  title: string;
  question: string;
  sampleAnswer: string;
  evaluationFocus: string;
}

export interface Lesson {
  id: string;
  code: string;
  grade: GradeLevel;
  title: string;
  summary: string;
  mebOutcome: string;
  estimatedMinutes: number;
  sections: LessonSection[];
  didYouKnow: string;
  keyTerms: KeyTerm[];
  examScenarios: ExamScenario[];
}

export interface GradeModule {
  grade: GradeLevel;
  title: string;
  shortTitle: string;
  description: string;
  labTitle: string;
  labDescription: string;
}

export interface GlossaryItem {
  term: string;
  grade: GradeLevel;
  category: string;
  definition: string;
  example: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface EvaluationResult {
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  requirementLabel: string;
}
