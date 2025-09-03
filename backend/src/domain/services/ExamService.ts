import { ExamConfig } from '../entities/Exam';

export interface ExamService {
  calculateScore(totalQuestions: number, correctAnswers: number): number;
  validateExamConfig(config: ExamConfig): { valid: boolean; errors: string[] };
  shuffleQuestions<T>(questions: T[]): T[];
  calculateTimeRemaining(startTime: Date, timeLimitMinutes: number): number;
  isExamTimeExpired(startTime: Date, timeLimitMinutes: number): boolean;
}

export class ExamServiceImpl implements ExamService {
  calculateScore(totalQuestions: number, correctAnswers: number): number {
    if (totalQuestions === 0) return 0;
    return Math.round((correctAnswers / totalQuestions) * 100);
  }

  validateExamConfig(config: ExamConfig): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (config.totalQuestions <= 0) {
      errors.push('Total questions must be greater than 0');
    }

    if (config.totalQuestions > 100) {
      errors.push('Total questions cannot exceed 100');
    }

    if (config.timeLimit <= 0) {
      errors.push('Time limit must be greater than 0');
    }

    if (config.timeLimit > 240) { // 4 hours max
      errors.push('Time limit cannot exceed 240 minutes');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  shuffleQuestions<T>(questions: T[]): T[] {
    const shuffled = [...questions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  calculateTimeRemaining(startTime: Date, timeLimitMinutes: number): number {
    const now = new Date();
    const elapsed = Math.floor((now.getTime() - startTime.getTime()) / 1000);
    const totalTimeSeconds = timeLimitMinutes * 60;
    return Math.max(0, totalTimeSeconds - elapsed);
  }

  isExamTimeExpired(startTime: Date, timeLimitMinutes: number): boolean {
    return this.calculateTimeRemaining(startTime, timeLimitMinutes) <= 0;
  }
}