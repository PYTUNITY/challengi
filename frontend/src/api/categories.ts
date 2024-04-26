import type { Category } from '@/types/categories'

export async function fetchCategories() {
  const res = await fetch('https://opentdb.com/api_category.php')
  const data = await res.json()
  const categories: Category[] = data.trivia_categories.map((category: Category) => {
    const name = category.name.replace('Entertainment: ', '').replace('Science: ', '')
    const link = name.replace(/\s/g, '-').replace(/&/g, 'and').toLowerCase()
    const image = `/images/category/${link}.svg`
    const count = 0
    return { ...category, name, link, image, count }
  })
  return categories
}

export async function fetchCounts() {
  const res = await fetch('https://opentdb.com/api_count_global.php')
  const data = await res.json()
  return data
}
