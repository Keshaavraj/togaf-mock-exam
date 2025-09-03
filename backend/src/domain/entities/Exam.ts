export interface ExamAttempt {
  id: string;
  userId: string;
  status: 'IN_PROGRESS' | 'COMPLETED' | 'ABANDONED';
  score?: number;
  totalQuestions: number;
  correctAnswers: number;
  startedAt: Date;
  completedAt?: Date;
  timeSpent?: number; // in seconds
}

export interface ExamQuestion {
  id: string;
  examAttemptId: string;
  questionId: string;
  position: number;
}

export interface UserAnswer {
  id: string;
  examAttemptId: string;
  questionId: string;
  selectedOptionId?: string;
  answeredAt: Date;
}

export interface ExamConfig {
  totalQuestions: number;
  timeLimit: number; // in minutes
  randomizeQuestions: boolean;
  categories?: string[];
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
}

export interface ExamSession extends ExamAttempt {
  questions: Array<{
    id: string;
    text: string;
    type: 'MULTIPLE_CHOICE' | 'TRUE_FALSE';
    options: Array<{
      id: string;
      text: string;
    }>;
    position: number;
  }>;
  userAnswers: UserAnswer[];
  timeRemaining: number; // in seconds
}

export interface ExamResult extends ExamAttempt {
  questions: Array<{
    id: string;
    text: string;
    explanation?: string;
    options: Array<{
      id: string;
      text: string;
      isCorrect: boolean;
    }>;
    userAnswer?: {
      selectedOptionId?: string;
      isCorrect: boolean;
    };
  }>;
  breakdown: {
    byCategory: Array<{
      categoryName: string;
      total: number;
      correct: number;
      percentage: number;
    }>;
    byDifficulty: Array<{
      difficulty: 'EASY' | 'MEDIUM' | 'HARD';
      total: number;
      correct: number;
      percentage: number;
    }>;
  };
}

export interface CreateExamData {
  userId: string;
  config: ExamConfig;
}

export interface SubmitAnswerData {
  examAttemptId: string;
  questionId: string;
  selectedOptionId?: string;
}