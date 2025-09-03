import { Question, QuestionWithOptions, CreateQuestionData, UpdateQuestionData, QuestionFilters } from '../entities/Question';

export interface QuestionRepository {
  findById(id: string): Promise<QuestionWithOptions | null>;
  findMany(filters: QuestionFilters): Promise<QuestionWithOptions[]>;
  findByIds(ids: string[]): Promise<QuestionWithOptions[]>;
  create(data: CreateQuestionData): Promise<QuestionWithOptions>;
  update(data: UpdateQuestionData): Promise<QuestionWithOptions>;
  delete(id: string): Promise<void>;
  count(filters: Omit<QuestionFilters, 'limit' | 'offset'>): Promise<number>;
  getRandomQuestions(count: number, filters?: Omit<QuestionFilters, 'limit' | 'offset'>): Promise<QuestionWithOptions[]>;
}