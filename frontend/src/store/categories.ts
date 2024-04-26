import { createWithEqualityFn as create } from 'zustand/traditional'
import { shallow } from 'zustand/shallow'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { fetchCategories, fetchCounts } from '@/api'
import { Category } from '@/types/categories'

interface Store {
  categories: Category[]
  loadCategories: () => void
  setCategories: () => Promise<undefined>
  setCounts: () => Promise<undefined>
}

const INITIAL_STATE = {
  categories: []
}

const useCategoriesStore = create<Store>()(
  immer(
    // persist(
    devtools(
      (set, get) => ({
        ...INITIAL_STATE,

        loadCategories: async () => {
          await get().setCategories()
          await get().setCounts()
        },

        setCategories: async () => {
          let categories = await fetchCategories()
          const store = get().categories
          if (store.length > 0) {
            categories = categories.map((category) => ({
              ...category,
              count: store.find(({ id }) => id === category.id)?.count
            }))
          }

          set((state) => {
            state.categories = categories
          })
        },

        setCounts: async () => {
          const counts = await fetchCounts()

          set((state) => {
            state.categories = state.categories.map((category) => ({
              ...category,
              count: counts.categories[category.id].total_num_of_verified_questions
            }))
          })
        }
      }),
      {
        name: `${import.meta.env.VITE_APP_NAME} Zustand Store`,
        store: 'categories'
      }
    )
    // {
    //   name: `${import.meta.env.VITE_LOCAL_STORAGE_KEY}:categories`
    // }
    // )
  ),
  shallow
)

export default useCategoriesStore
