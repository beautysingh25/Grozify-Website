import React from 'react'
import Home from './Components/Home/Home'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Fruits from './Components/Fruits/Fruits'
import SeaFood from './Components/SeaFood/SeaFood'
import Dairy from './Components/Dairy/Dairy'
import AllProducts from './Components/AllProducts/AllProducts'
import Layout from './Components/Layout/Layout'

const App = () => {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout/>,
      children: [
        {
          path: '/',
          element: <Home/>
        },
        {
          path: '/fruits',
          element: <Fruits/>
        },
        {
          path: '/dairy',
          element: <Dairy/>
        },
        {
          path: '/seafood',
          element: <SeaFood/>
        },
        {
          path: '/viewAll',
          element: <AllProducts/>
        }
      ]
    }
  ]) 


  return (
    <RouterProvider router={router} />
  )
}

export default App;
