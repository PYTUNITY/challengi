export interface QueryParams {
  amount?: string
  category?: string
  difficulty?: string
  type?: string
}

export interface OpentdbData {
  question: string
  incorrect_answers: string[]
  correct_answer: string
}

export interface Question {
  question?: string
  options: string[]
  answer: string
  player: {
    option: string
    status: boolean
  }
}
