export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'USER' | 'ADMIN'
  createdAt: string
  updatedAt: string
}

export interface UserProfile extends Omit<User, 'id' | 'createdAt' | 'updatedAt'> {
  totalExams: number
  averageScore: number
  bestScore: number
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
}

export interface Category {
  id: string
  name: string
  description?: string
  createdAt: string
  updatedAt: string
  questionCount?: number
}

export interface QuestionOption {
  id: string
  text: string
  isCorrect?: boolean
}

export interface Question {
  id: string
  text: string
  type: 'MULTIPLE_CHOICE' | 'TRUE_FALSE'
  difficulty: 'EASY' | 'MEDIUM' | 'HARD'
  explanation?: string
  categoryId: string
  category: {
    id: string
    name: string
  }
  options: QuestionOption[]
  createdAt: string
  updatedAt: string
}

export interface ExamConfig {
  totalQuestions: number
  timeLimit: number
  randomizeQuestions: boolean
  categories?: string[]
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD'
}

export interface ExamAttempt {
  id: string
  userId: string
  status: 'IN_PROGRESS' | 'COMPLETED' | 'ABANDONED'
  score?: number
  totalQuestions: number
  correctAnswers: number
  startedAt: string
  completedAt?: string
  timeSpent?: number
}

export interface ExamQuestion {
  id: string
  text: string
  type: 'MULTIPLE_CHOICE' | 'TRUE_FALSE'
  options: Array<{
    id: string
    text: string
  }>
  position: number
}

export interface UserAnswer {
  id: string
  examAttemptId: string
  questionId: string
  selectedOptionId?: string
  answeredAt: string
}

export interface ExamSession extends ExamAttempt {
  questions: ExamQuestion[]
  userAnswers: UserAnswer[]
  timeRemaining: number
}

export interface ExamResult extends ExamAttempt {
  questions: Array<{
    id: string
    text: string
    explanation?: string
    options: Array<{
      id: string
      text: string
      isCorrect: boolean
    }>
    userAnswer?: {
      selectedOptionId?: string
      isCorrect: boolean
    }
  }>
  breakdown: {
    byCategory: Array<{
      categoryName: string
      total: number
      correct: number
      percentage: number
    }>
    byDifficulty: Array<{
      difficulty: 'EASY' | 'MEDIUM' | 'HARD'
      total: number
      correct: number
      percentage: number
    }>
  }
}

export interface ApiError {
  error: string
  details?: any[]
  stack?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    total: number
    limit: number
    offset: number
    hasMore: boolean
  }
}

export interface ExamProgress {
  totalQuestions: number
  answeredQuestions: number
  timeSpent: number
}