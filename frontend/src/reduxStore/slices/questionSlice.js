import { createSlice,createAsyncThunk  } from '@reduxjs/toolkit'
import {setLocalStorage,getLocalStorage,removeLocalStorage} from '../../utils/localstorage'
import { fetchQuestions } from '@/api'
import { arrShuffle, queryBuilder, htmlDecode } from '@/lib/utils'
const initialState = {
    questions: [],
    question:{},
    loading:false
}

export const getAllQuestions = createAsyncThunk('questions/getall',(params, thunkAPI) => {
    try {
       const response = fetchQuestions(params)
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  })

export const questionSlice = createSlice({
    name: 'question',
    initialState,
    reducers: {
      setOption:(state,action)=>{
        if(state.question.question){
            state.question.player.option = action.payload.option
            state.question.player.status = action.payload.status
           
        } 
      },
      
    //   answerQuestion: (state) => {
    //     removeLocalStorage('user')
    //     state.user = null
    //   },
    
    },
    extraReducers: (builder) => {
        builder
          .addCase(getAllQuestions.pending, (state) => {
            state.questions = []
            state.question = {}
            state.loading = false
            console.log('loading');
            state.loading = true
          })
          .addCase(getAllQuestions.fulfilled, (state, action) => {
            console.log('succeeded');
            state.questions = action.payload;
            let randomIndex = Math.floor(Math.random() * state.questions.length)
            state.question = state.questions[randomIndex]
            state.loading = false
          })
          .addCase(getAllQuestions.rejected, (state, action) => {
            console.log('failed');
            state.error = action.payload;
            state.loading = false
          });
      },
  })

  export const {setOption} = questionSlice.actions
  export default questionSlice.reducer