import { create } from 'zustand'
import { ExamSession, UserAnswer, ExamConfig } from '@/types'

interface ExamState {
  currentExam: ExamSession | null
  currentQuestionIndex: number
  timeRemaining: number
  isTimerRunning: boolean
  answers: Record<string, string | undefined>
  examConfig: ExamConfig | null
  isSubmitting: boolean
}

interface ExamActions {
  startExam: (exam: ExamSession, config: ExamConfig) => void
  endExam: () => void
  setCurrentQuestionIndex: (index: number) => void
  updateTimeRemaining: (seconds: number) => void
  startTimer: () => void
  stopTimer: () => void
  saveAnswer: (questionId: string, optionId: string | undefined) => void
  loadAnswers: (userAnswers: UserAnswer[]) => void
  setSubmitting: (submitting: boolean) => void
  resetExam: () => void
}

export const useExamStore = create<ExamState & ExamActions>()((set, get) => ({
  currentExam: null,
  currentQuestionIndex: 0,
  timeRemaining: 0,
  isTimerRunning: false,
  answers: {},
  examConfig: null,
  isSubmitting: false,

  startExam: (exam, config) =>
    set({
      currentExam: exam,
      examConfig: config,
      currentQuestionIndex: 0,
      timeRemaining: exam.timeRemaining,
      isTimerRunning: true,
      answers: {},
      isSubmitting: false,
    }),

  endExam: () =>
    set({
      currentExam: null,
      examConfig: null,
      currentQuestionIndex: 0,
      timeRemaining: 0,
      isTimerRunning: false,
      answers: {},
      isSubmitting: false,
    }),

  setCurrentQuestionIndex: (index) =>
    set({
      currentQuestionIndex: index,
    }),

  updateTimeRemaining: (seconds) =>
    set({
      timeRemaining: Math.max(0, seconds),
    }),

  startTimer: () =>
    set({
      isTimerRunning: true,
    }),

  stopTimer: () =>
    set({
      isTimerRunning: false,
    }),

  saveAnswer: (questionId, optionId) =>
    set((state) => ({
      answers: {
        ...state.answers,
        [questionId]: optionId,
      },
    })),

  loadAnswers: (userAnswers) => {
    const answers: Record<string, string | undefined> = {}
    userAnswers.forEach((answer) => {
      answers[answer.questionId] = answer.selectedOptionId
    })
    set({ answers })
  },

  setSubmitting: (submitting) =>
    set({
      isSubmitting: submitting,
    }),

  resetExam: () =>
    set({
      currentExam: null,
      examConfig: null,
      currentQuestionIndex: 0,
      timeRemaining: 0,
      isTimerRunning: false,
      answers: {},
      isSubmitting: false,
    }),
}))

// Timer hook
export const useExamTimer = () => {
  const { timeRemaining, isTimerRunning, updateTimeRemaining, stopTimer } = useExamStore()

  const startTimer = () => {
    const interval = setInterval(() => {
      const state = useExamStore.getState()
      if (!state.isTimerRunning) {
        clearInterval(interval)
        return
      }

      if (state.timeRemaining <= 1) {
        clearInterval(interval)
        state.stopTimer()
        // Auto-submit exam when time runs out
        return
      }

      state.updateTimeRemaining(state.timeRemaining - 1)
    }, 1000)

    return () => clearInterval(interval)
  }

  return {
    timeRemaining,
    isTimerRunning,
    startTimer,
    stopTimer,
  }
}