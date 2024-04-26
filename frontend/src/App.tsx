import { RouterProvider } from 'react-router-dom'
import router from '@/routes/Router'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import '@/assets/styles/app.scss'

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}

export default App
