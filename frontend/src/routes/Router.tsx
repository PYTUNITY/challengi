import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '@/components/layouts/RootLayout'
import Errors from '@/components/shared/errors/ErrorPage'
import { Home, Setup, Game, Result, Terms, Privacy } from '@/pages'
import {ProtectedRoute} from '../utils/ProtectedRoute'
import { Information } from '@/components/profile/Information'
import { Security } from '@/components/profile/Security'
import { Verification } from '@/components/profile/Verification'
import { Profile } from '@/components/profile/Profile'

import {Puzzle} from '@/components/puzzle/Puzzle'

import { Categories } from '@/pages/Categories'
import {Category} from '@/pages/Category'

// import {Register} from '../components/authUser/Register'
const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      errorElement: <Errors />,
      children: [
        { index: true, element: <Home /> },
        { path: 'category/:category', element: <Setup /> },
        { path: 'result', element: <Result /> },
        { path: 'terms', element: <Terms /> },
        { path: 'privacy', element: <Privacy /> },
        { path: 'puzzle', element: <Puzzle /> },
        
        
        // { path: 'register', element: <Register /> },
        { path: 'game', element: <Game /> },
        { path: 'categories', element: <Categories /> },
        { path: 'category', element: <Category /> },

        {  element: <ProtectedRoute role="user" />,
          children:[
            // { path: 'game', element: <Game /> },
          ]
         }
      ]
    }
  ],
  {
    basename: import.meta.env.VITE_BASE_URL
  }
)

export default router
