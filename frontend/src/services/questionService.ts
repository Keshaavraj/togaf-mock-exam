import { api, handleApiError, getApiData } from './api'
import { Question, Category, PaginatedResponse } from '@/types'

interface QuestionFilters {
  categoryId?: string
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD'
  type?: 'MULTIPLE_CHOICE' | 'TRUE_FALSE'
  limit?: number
  offset?: number
}

interface CreateQuestionData {
  text: string
  type?: 'MULTIPLE_CHOICE' | 'TRUE_FALSE'
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD'
  explanation?: string
  categoryId: string
  options: Array<{
    text: string
    isCorrect: boolean
  }>
}

interface UpdateQuestionData extends Partial<CreateQuestionData> {
  id: string
}

interface CreateCategoryData {
  name: string
  description?: string
}

interface UpdateCategoryData extends Partial<CreateCategoryData> {
  id: string
}

export const questionService = {
  async getQuestions(filters: QuestionFilters = {}): Promise<PaginatedResponse<Question>> {
    try {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          params.append(key, value.toString())
        }
      })

      const response = await api.get<{
        questions: Question[]
        pagination: PaginatedResponse<Question>['pagination']
      }>(`/questions?${params.toString()}`)
      
      const data = getApiData(response)
      return {
        data: data.questions,
        pagination: data.pagination,
      }
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async getQuestion(id: string): Promise<Question> {
    try {
      const response = await api.get<Question>(`/questions/${id}`)
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async createQuestion(data: CreateQuestionData): Promise<{ message: string; question: Question }> {
    try {
      const response = await api.post<{ message: string; question: Question }>('/questions', data)
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async updateQuestion(data: UpdateQuestionData): Promise<{ message: string; question: Question }> {
    try {
      const { id, ...updateData } = data
      const response = await api.put<{ message: string; question: Question }>(
        `/questions/${id}`,
        updateData
      )
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async deleteQuestion(id: string): Promise<void> {
    try {
      await api.delete(`/questions/${id}`)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async getRandomQuestions(
    count: number,
    filters?: {
      categoryId?: string
      difficulty?: 'EASY' | 'MEDIUM' | 'HARD'
      type?: 'MULTIPLE_CHOICE' | 'TRUE_FALSE'
    }
  ): Promise<Question[]> {
    try {
      const params = new URLSearchParams({ count: count.toString() })
      
      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined) {
            params.append(key, value)
          }
        })
      }

      const response = await api.get<Question[]>(`/questions/random?${params.toString()}`)
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },
}

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    try {
      const response = await api.get<Category[]>('/categories')
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async getCategory(id: string): Promise<Category> {
    try {
      const response = await api.get<Category>(`/categories/${id}`)
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async createCategory(data: CreateCategoryData): Promise<{ message: string; category: Category }> {
    try {
      const response = await api.post<{ message: string; category: Category }>('/categories', data)
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async updateCategory(data: UpdateCategoryData): Promise<{ message: string; category: Category }> {
    try {
      const { id, ...updateData } = data
      const response = await api.put<{ message: string; category: Category }>(
        `/categories/${id}`,
        updateData
      )
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async deleteCategory(id: string): Promise<void> {
    try {
      await api.delete(`/categories/${id}`)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },
}