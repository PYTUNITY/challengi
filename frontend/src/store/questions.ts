import { createWithEqualityFn as create } from 'zustand/traditional'
import { shallow } from 'zustand/shallow'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { fetchQuestions } from '@/api'
import { QueryParams, Question } from '@/types/questions'

interface Store {
  questions: Question[]
  position: number
  index: number
  resetQuestions: () => void
  setQuestions: (query: QueryParams) => void
  setOption: (option: string, status: boolean) => void
  quizResult: () => Record<string, number>
  previusQuestion: () => void
  nextQuestion: () => void
}

const INITIAL_STATE = {
  questions: [],
  position: 0,
  index: 0
}

const useQuestionsStore = create<Store>()( 
  immer(
    // persist(
    devtools(
      (set, get) => ({
        ...INITIAL_STATE,

        resetQuestions: () => {
          set(() => INITIAL_STATE)
        },

        setQuestions: async (query) => {
          const questions = await fetchQuestions(query)
          
          set((state) => {
            state.questions = questions
            state.position = 0
            state.index = 0
          })
        },

        setOption: (option, status) => {
          set((state) => {
            console.log('from useQuestionsStore file ',state.questions)
            state.questions[state.index].player.option = option
            state.questions[state.index].player.status = status
            state.position += 1
          })
        },
        
        quizResult: () => {
          const questions = get().questions
          const count = {
            total: questions.length,
            correct: questions.filter((question) => question.player.status).length,
            wrong: questions.filter((question) => !question.player.status).length
          }
          return count
        },

        previusQuestion: () => {
          set((state) => {
            state.index -= 1
          })
        },

        nextQuestion: () => {
          set((state) => {
            state.index += 1
          })
        },
        
      }),
      {
        name: `${import.meta.env.VITE_APP_NAME} Zustand Store`,
        store: 'questions'
      }
    )
    //   {
    //     name: `${import.meta.env.VITE_LOCAL_STORAGE_KEY}:questions`
    //   }
    // )
  ),
  shallow
)

export default useQuestionsStore
