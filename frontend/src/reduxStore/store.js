import { configureStore } from '@reduxjs/toolkit'
import userReducer  from './slices/userSlice'


export const storeApp = configureStore({
  reducer: {
    userAuth:userReducer
  },
})