export interface Question {
  id: string;
  text: string;
  type: 'MULTIPLE_CHOICE' | 'TRUE_FALSE';
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  explanation?: string;
  categoryId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
  questionId: string;
}

export interface QuestionWithOptions extends Question {
  options: QuestionOption[];
  category: {
    id: string;
    name: string;
  };
}

export interface CreateQuestionData {
  text: string;
  type?: 'MULTIPLE_CHOICE' | 'TRUE_FALSE';
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
  explanation?: string;
  categoryId: string;
  options: Array<{
    text: string;
    isCorrect: boolean;
  }>;
}

export interface UpdateQuestionData extends Partial<CreateQuestionData> {
  id: string;
}

export interface QuestionFilters {
  categoryId?: string;
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
  type?: 'MULTIPLE_CHOICE' | 'TRUE_FALSE';
  limit?: number;
  offset?: number;
}