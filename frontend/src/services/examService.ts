import { api, handleApiError, getApiData } from './api'
import { 
  ExamConfig, 
  ExamAttempt, 
  ExamSession, 
  ExamResult, 
  ExamProgress, 
  UserAnswer 
} from '@/types'

interface CreateExamResponse {
  message: string
  examAttempt: ExamAttempt
}

interface SubmitAnswerResponse {
  message: string
  userAnswer: UserAnswer
}

interface CompleteExamResponse {
  message: string
  result: ExamResult
}

export const examService = {
  async createExam(config: ExamConfig): Promise<CreateExamResponse> {
    try {
      const response = await api.post<CreateExamResponse>('/exams', config)
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async getExamSession(examId: string): Promise<ExamSession> {
    try {
      const response = await api.get<ExamSession>(`/exams/${examId}`)
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async submitAnswer(
    examId: string,
    questionId: string,
    selectedOptionId?: string
  ): Promise<SubmitAnswerResponse> {
    try {
      const response = await api.post<SubmitAnswerResponse>(
        `/exams/${examId}/answers`,
        {
          questionId,
          selectedOptionId,
        }
      )
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async completeExam(examId: string): Promise<CompleteExamResponse> {
    try {
      const response = await api.post<CompleteExamResponse>(
        `/exams/${examId}/complete`
      )
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async getExamResult(examId: string): Promise<ExamResult> {
    try {
      const response = await api.get<ExamResult>(`/exams/${examId}/result`)
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async getUserExamHistory(
    limit?: number,
    offset?: number
  ): Promise<ExamAttempt[]> {
    try {
      const params = new URLSearchParams()
      if (limit) params.append('limit', limit.toString())
      if (offset) params.append('offset', offset.toString())

      const response = await api.get<ExamAttempt[]>(
        `/exams/history?${params.toString()}`
      )
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async abandonExam(examId: string): Promise<void> {
    try {
      await api.post(`/exams/${examId}/abandon`)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async getExamProgress(examId: string): Promise<ExamProgress> {
    try {
      const response = await api.get<ExamProgress>(`/exams/${examId}/progress`)
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },
}