import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import Skeleton from './Skeleton'
import { useCategoriesStore } from '@/store'
import './categories.scss'
import { fetchQuestions } from '@/api'
import { Questions} from './Questions'
function Categories() {
  const [questions,setQuestions] = useState([])
  const [categoryId,setCategoryId] = useState(9)
  const [nbr,setNbr] = useState(8)
  const nbrItem = 4
  const categories = useCategoriesStore((state) => state.categories)
  const loadCategories = useCategoriesStore((state) => state.loadCategories)
  const [resize,setResize]= useState(769)
  useEffect(() => {
    loadCategories()
    setResize(window.innerWidth)
  }, [loadCategories])


  
  if (categories.length === 0) {
    return <Skeleton /> 
  }
  const fetchData=(idCategory:number)=>{

    let res =  fetchQuestions({difficulty:'medium',amount:'20',category:`${idCategory}`,type:'multiple'})
    res.then(result => {
      console.log(result)
    }).catch(err=>{
      console.log(err)
    })
  }
  const showQuestions = (id:number)=>{
    setCategoryId(id)
    
  }
  window.addEventListener('resize', ()=>{
    setResize(window.innerWidth)
    
  });
  console.log(categoryId)
  
  return (
    <div className=" category ">
      <div className="category_header flex items-center justify-between">
        {
          // resize >= 768 && <Link to="categories" className='hover:text-amber-400' >All Categories</Link>
          
        }

      </div>
      <div className="categories">
        {resize <= 768 ? 
          <div className="category_name">
            {categories.map((item,index)=>
              {
                if(index < nbrItem){
                  return(
                    <div className='mb-6 category_question'>
                      <h1 key={item.id}  className='category_title title py-2 px-4 md:p-0'>{item.name}</h1>
                      <div className='questions flex  flex-wrap'>
                        {Array.from({ length: nbr }, (_, index) => (
                          <Questions key={index} categoryNbr={item.id} />
                        ))}
                      </div>
                      
                    </div>
                  )
                }
              }
            )}
            {/* <Link to="categories" className='flex justify-center text-lg font-semibold '>show all categories</Link>   */}
          </div>:
          <div className='category_quiz flex '>
            <div className="category_item overflow-auto ">
              {categories.map((item)=>
                {
                  return(
                  <div className='mb-6 category_question relative flex items-center'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="26" viewBox="0 0 22 26" fill="none">
                      <path d="M7.87501 4.20492e-06C7.72987 0.0215871 7.59125 0.0748467 7.46901 0.156004C7.46901 0.156004 6.20401 0.952004 4.84401 1.813C3.48401 2.673 1.97101 3.621 1.62501 3.813L1.56201 3.843C0.306006 4.618 0.0450061 5.884 6.07641e-06 6.594C-0.00299392 6.627 6.07641e-06 6.654 6.07641e-06 6.689C-0.0109939 6.955 6.07641e-06 7.126 6.07641e-06 7.126V20.189C6.07641e-06 22.087 2.21301 23 4.31301 23C5.01301 23 5.71301 22.887 6.31301 22.687C6.71301 22.487 7.00001 22.087 7.00001 21.687V11.187C7.00001 8.887 7.50001 7.807 9.00001 6.907C9.40001 6.707 13.594 3.812 13.594 3.812C13.794 3.612 14 3.206 14 2.906V2.812C14 2.412 13.8 2.106 13.5 1.906C13.2 1.706 12.8 1.706 12.5 1.906C12.4 2.006 6.30001 6.113 5.00001 6.813C3.70001 7.613 2.48701 7.806 2.18701 7.406C2.09401 7.313 2.01301 7.028 2.00001 6.75V6.687C2.00101 6.415 2.07101 5.903 2.62501 5.562C3.18701 5.249 4.58201 4.358 5.93801 3.5C6.51101 3.137 6.58201 3.098 7.03101 2.812C7.09011 3.0563 7.23904 3.26938 7.44815 3.40882C7.65727 3.54827 7.91122 3.60386 8.15947 3.56452C8.40771 3.52519 8.63204 3.39381 8.7878 3.19655C8.94356 2.99929 9.01932 2.7506 9.00001 2.5V1C9.00112 0.857469 8.97176 0.716342 8.91388 0.586083C8.856 0.455825 8.77094 0.339446 8.6644 0.244748C8.55787 0.15005 8.43232 0.0792211 8.29617 0.0370104C8.16002 -0.00520026 8.01643 -0.0178176 7.87501 4.20492e-06ZM15.875 3.5C15.716 3.52645 15.5657 3.59095 15.437 3.688C15.437 3.688 10.403 7.075 9.53101 7.656L9.50001 7.688C8.77601 8.231 8.34701 8.877 8.15601 9.468C8.04959 9.80155 7.99693 10.1499 8.00001 10.5V10.813C7.99856 10.844 7.99856 10.875 8.00001 10.906V23C8.00001 24.9 10.188 26 12.188 26C13.088 26 13.9 25.806 14.5 25.406C15.7 24.706 21.5 20.188 21.5 20.188C21.8 19.988 22 19.706 22 19.406V6.406C22 5.906 21.806 5.606 21.406 5.406C21.106 5.206 20.613 5.3 20.313 5.5C18.713 6.7 14.406 10.088 13.406 10.688C12.006 11.488 10.687 11.688 10.187 11.188C9.98701 10.988 10 10.8 10 10.5C10.0053 10.3267 10.0263 10.1807 10.063 10.062C10.119 9.888 10.233 9.674 10.656 9.344C10.676 9.328 10.666 9.329 10.687 9.313C11.41 8.83 13.621 7.323 15.063 6.343C15.1447 6.56217 15.3006 6.74577 15.5037 6.86186C15.7067 6.97795 15.9441 7.01919 16.1744 6.97841C16.4047 6.93762 16.6134 6.8174 16.7643 6.63864C16.9151 6.45988 16.9985 6.2339 17 6V4.5C17.0011 4.35747 16.9718 4.21634 16.9139 4.08608C16.856 3.95583 16.7709 3.83945 16.6644 3.74475C16.5579 3.65005 16.4323 3.57922 16.2962 3.53701C16.16 3.4948 16.0164 3.48218 15.875 3.5ZM20 10.813V12.813L15 16.687V14.687L20 10.813Z" fill="#F8F8F8"/>
                    </svg>
                    <h1 
                      key={item.id}
                      onClick={()=>showQuestions(item.id)}  
                      className=
                      {
                        categoryId === item.id ? 
                        'active category_title title py-2  pl-4 ' :
                        ' category_title title py-2  pl-4'
                      }
                    >
                      {item.name}
                    </h1>
                    
                  </div>
                )}
              )}  
            </div>
            <div className='questions_quiz flex  flex-wrap content-start pl-5 pt-5'>
              {Array.from({ length: nbr }, (_, index) => (
                <Questions key={index} categoryNbr={categoryId} />
              ))}
            </div>
          </div>
        
        }
       
        {/* {categories.map(({ id, name, link, image, count }) => (
          <Card key={id} className="categories-card">
            <Link to={`/category/${link}`}>
              <CardContent>
                <img src={image} alt={`an illustration of a ${name}`} width="80" height="80" />
              </CardContent>
              <CardFooter>
                <div className="flex flex-col gap-1">
                  <CardTitle className="capitalize">{name}</CardTitle>
                  <CardDescription>count {count}</CardDescription>
                </div>
              </CardFooter>
            </Link>
          </Card>
        ))} */}
      </div>
    </div>
  )
}

export default Categories
