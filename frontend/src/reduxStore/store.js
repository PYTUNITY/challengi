import { configureStore } from '@reduxjs/toolkit'
import userReducer  from './slices/userSlice'
import questionReducer from './slices/questionSlice'

export const storeApp = configureStore({
  reducer: {
    userAuth:userReducer,
    quizQuestion:questionReducer,
  }
})