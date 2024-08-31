import { configureStore } from '@reduxjs/toolkit'
import userReducer  from './slices/userSlice'

import popupReducer from './slices/popupSlice'

export const storeApp = configureStore({
  reducer: {
    userAuth:userReducer,
    popUp:popupReducer,
  },
import questionReducer from './slices/questionSlice'
import categoriesReducer from './slices/categorySlice'
export const storeApp = configureStore({
  reducer: {
    userAuth:userReducer,
    quizQuestion:questionReducer,
    categories:categoriesReducer
  }
})