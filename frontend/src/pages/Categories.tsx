import React, { useEffect, useState } from 'react'
import {getAllQuestions,setCategoriesQuestions,getAllCategories}from '@/reduxStore/slices/categorySlice'
import { useDispatch, useSelector } from 'react-redux'
import { Questions } from '@/components/home/categories/Questions'
import { Link } from 'react-router-dom'
export const Categories = () => {
  const [categories,setCategories]=useState([])
  const [categoriesQuestion,setCategoriesQuestion]=useState([])
  const [checkedItems, setCheckedItems] = useState({});
  const [nbr,setNbr] = useState(20)
  const dispatch = useDispatch()
  const allCategories = useSelector(state=>state.categories.categories)
  // const allQuestions = useSelector(state=>state.categories.questions)
  console.log(allCategories.length)

  useEffect(()=>{
    
    dispatch(getAllCategories())
   
    
  },[])
  console.log(allCategories)

  return (
    <>
      <h2 className='mt-6 mb-4 text-2xl font-semibold'>All Categories</h2>
      <div className='flex flex-wrap  justify-center  sm:justify-between  '>
       {allCategories&&allCategories.map((item,index)=>
              {
               
              return(
                <Link to={`/category?id=${item.id}&name=${item.name}`}>
                  <div className=' mb-4 category_question w-60 h-64 flex flex-col  justify-center items-center  rounded-2xl sm:w-64 h-72 md:w-56 h-60 lg:w-72' style={{boxShadow: '1px 1px 10px rgba(0, 0, 0,0.3)',cursor:'pointer' }}>
                  <img src={item.image} style={{width:'100px',height:'100px'}} />
                  <h1 key={item.id}  className='category_title text-lg font-bold p-4  mb-2 '>{item.name}</h1>
                  {/* <div className='questions flex  flex-wrap'>
                    {Array.from({ length: nbr }, (_, index) => (
                      <Questions key={index} categoryNbr={item.id} />
                    ))}
                  </div> */}
                  
                </div>
                
                </Link>
              )
              }
        )}
      </div>   
   </>
  )
}
