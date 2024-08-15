import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import {getAllQuestions}from '@/reduxStore/slices/questionSlice'
import { QuestionList } from '@/components/questionList/QuestionList';
import { Link } from 'react-router-dom';

export const Category = () => {
    const [searchParams] = useSearchParams();
    const name = searchParams.get('name');
    const id = searchParams.get('id');
    const questions = useSelector(state=>state.quizQuestion.questions)
    const dispatch = useDispatch()
    useEffect(()=>{
        dispatch(getAllQuestions({difficulty:'medium',amount:'20',category:`${id}`,type:'multiple'}))
    },[])
    console.log(questions)
    console.log(name)
    return (
        <div>
            <h2 className='mt-6 mb-4 text-2xl font-semibold'> {name} </h2>
            <div className="questionList flex flex-wrap ">
                {
                    questions&&questions.map((question,index)=>{
                        return(
                            <Link to='/game'>
                                <QuestionList key={index} />
                            </Link>
                        )
                    })
                }
            </div>
        </div>
    )
}
