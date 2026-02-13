import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import SideBar from './Components/SideBar/SideBar'
import Home from './Pages/Home/Home'
import About from './Pages/About/About'
import Layout from './Components/Layout/Layout'
import Meals from './Pages/Meals/Meals'
import Ingredients from './Pages/Ingredients/Ingredients'

function App() {

  let routers=createBrowserRouter([
    {path:'',element:<Layout/>,children:[
      {index:true,element:<Home/>},
      {path:'about',element:<About/>},
      {path:'Meals',element:<Meals/>},
      {path:'Ingredients',element:<Ingredients/>},
    ]
    }
  ])

  return (
    <>
    <RouterProvider router={routers}></RouterProvider>
    </>
  )
}

export default App
