import { configureStore } from '@reduxjs/toolkit'
import userReducer  from './slices/userSlice'
import popupReducer from './slices/popupSlice'

export const storeApp = configureStore({
  reducer: {
    userAuth:userReducer,
    popUp:popupReducer,
  },
})