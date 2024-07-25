import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import Skeleton from './Skeleton'
import { useCategoriesStore } from '@/store'
import './categories.scss'

function Categories() {
  const categories = useCategoriesStore((state) => state.categories)
  const loadCategories = useCategoriesStore((state) => state.loadCategories)

  useEffect(() => {
    loadCategories()
  }, [loadCategories])

  if (categories.length === 0) {
    return <Skeleton /> 
  }

  return (
    <div className=" category mt-8 ">
      
      <h2 className="text-2xl font-bold mb-4 ">Categories</h2>
      <div className="categories ">
        {categories.map(({ id, name, link, image, count }) => (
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
        ))}
      </div>
    </div>
  )
}

export default Categories
