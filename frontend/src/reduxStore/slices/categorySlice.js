import { createSlice,createAsyncThunk  } from '@reduxjs/toolkit'
import {setLocalStorage,getLocalStorage,removeLocalStorage} from '../../utils/localstorage'
import { fetchQuestions } from '@/api'
import { fetchCategories } from '@/api/categories'
const initialState = {
    categories: [],
    questions:[],
    categories_questions:[],
}

// export const getAllQuestions = createAsyncThunk('questions/getall',(params, thunkAPI) => {
//     try {
//        const response = fetchQuestions(params)
//       return response;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response.data);
//     }
//   })
  export const getAllCategories = createAsyncThunk('category/getall',(params, thunkAPI) => {
    try {
       const response = fetchCategories()
       console.log(response)
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  })
export const categorySlice = createSlice({
    name: 'category',
    initialState,
    reducers: {
        setCategoriesQuestions:(state,action)=>{
        
            state.categories_questions = [...state.categories_questions,action.payload]
        }    
    },
    extraReducers: (builder) => {
        builder
          .addCase(getAllCategories.pending, (state) => {
            console.log('loading');
          })
          .addCase(getAllCategories.fulfilled, (state, action) => {
            console.log('succeeded');
            state.categories = action.payload;
            
          })
          .addCase(getAllCategories.rejected, (state, action) => {
            console.log('failed');
            state.error = action.payload;
          });
      },
  })

  export const {setCategoriesQuestions} = categorySlice.actions
  export default categorySlice.reducer