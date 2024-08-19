import { createSlice } from "@reduxjs/toolkit";
const initialState={
    popupProfile:false,
    popupLogin:false,
    popupMenu:false,
    popupRegister:false,
}
export const popupSlice = createSlice({
    name:'popup',
    initialState,
    reducers:{
        setPopup:(state,action)=>{
            console.log(action.payload)
            return state =  {...state,
                [action.payload.name]:action.payload.value
            }
            console.log(...state)
        }
    }
})
export const {setPopup} = popupSlice.actions
export default popupSlice.reducer