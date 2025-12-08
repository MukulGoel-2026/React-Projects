import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './Components/Home/Home.jsx'
import About from './Components/About/About.jsx'
import Contract from './Components/Contract/Contract.jsx'
import User from './Components/User/User.jsx'

// const router = createBrowserRouter([
//   {
//     path:"/",
//     element:<App />,
//     children: [
//       {
//         path:"",
//         element:<Home/>
//       },
//       {
//         path:"about",
//         element:<About />
//       },
//       {
//         path:"contract",
//         element:<Contract />
//       }
//     ]
//   }
// ]) 


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element = {<App />} >
      <Route path='' element ={<Home/>}/>
      <Route path='about' element ={<About/>}/>
      <Route path='contract' element ={<Contract/>}/>
      <Route path='user/:userid' element ={<User/>}/>
    </Route>
  )
)



createRoot(document.getElementById('root')).render(
  <StrictMode>
    < RouterProvider router={router}/>
  </StrictMode>,
)
