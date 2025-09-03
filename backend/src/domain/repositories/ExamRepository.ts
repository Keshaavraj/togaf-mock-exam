import { ExamAttempt, ExamSession, ExamResult, CreateExamData, SubmitAnswerData, UserAnswer } from '../entities/Exam';

export interface ExamRepository {
  createExamAttempt(data: CreateExamData): Promise<ExamAttempt>;
  getExamSession(examAttemptId: string, userId: string): Promise<ExamSession | null>;
  submitAnswer(data: SubmitAnswerData): Promise<UserAnswer>;
  completeExam(examAttemptId: string, userId: string): Promise<ExamResult>;
  getExamResult(examAttemptId: string, userId: string): Promise<ExamResult | null>;
  getUserExamHistory(userId: string, limit?: number, offset?: number): Promise<ExamAttempt[]>;
  abandonExam(examAttemptId: string, userId: string): Promise<void>;
  getExamProgress(examAttemptId: string, userId: string): Promise<{
    totalQuestions: number;
    answeredQuestions: number;
    timeSpent: number;
  } | null>;
}