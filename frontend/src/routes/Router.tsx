import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '@/components/layouts/RootLayout'
import Errors from '@/components/shared/errors/ErrorPage'
import { Home, Setup, Game, Result, Terms, Privacy } from '@/pages'
import {ProtectedRoute} from '../utils/ProtectedRoute'
const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      errorElement: <Errors />,
      children: [
        { index: true, element: <Home /> },
        { path: 'category/:category', element: <Setup /> },
        { path: 'game', element: <Game /> },
        { path: 'result', element: <Result /> },
        { path: 'terms', element: <Terms /> },
        { path: 'privacy', element: <Privacy /> }
      ]
    }
  ],
  {
    basename: import.meta.env.VITE_BASE_URL
  }
)

export default router
