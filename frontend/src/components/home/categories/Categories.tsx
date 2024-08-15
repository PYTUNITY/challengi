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
  const [nbr,setNbr] = useState(12)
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
    <div className=" category mt-8 ">
      <div className="category_header flex items-center justify-between">
        <h2 className="text-2xl font-bold mb-4 ">Categories</h2>
        {
          resize >= 768 && <Link to="categories" className='hover:text-amber-400' >All Categories</Link>
          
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
                      <h1 key={item.id}  className='category_title text-xl font-bold p-4  mb-2 rounded-lg'>{item.name}</h1>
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
            <Link to="categories" className='flex justify-center text-lg font-semibold '>show all categories</Link>  
          </div>:
          <div className='category_quiz flex '>
            <div className="category_item overflow-auto">
              {categories.map((item)=>
                {
                  return(
                  <div className='mb-6 category_question'>
                    <h1 key={item.id}
                    
                    onClick={()=>showQuestions(item.id)}  className={categoryId === item.id ? 'active category_title text-xl font-bold p-2  mb-2 rounded-lg' : ' category_title text-xl font-bold p-4  mb-2 rounded-lg'}>{item.name}</h1>
                    
                  </div>
                )}
              )}  
            </div>
            <div className='questions_quiz flex  flex-wrap pl-8'>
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
