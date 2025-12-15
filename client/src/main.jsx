import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {ToastContainer} from 'react-toastify'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Login from './pages/login/Login.jsx'
import ProtectRoute from './api/ProtectRoute.jsx'
import Register from './pages/register/Register.jsx'
import User from './pages/user/User.jsx'

const router = createBrowserRouter([
{
  path:'/',
  element:<App/>,
  children:[
    { path:'/', element:<div>Home Page</div> },
    {path:'/users', element:<div><ProtectRoute><User/></ProtectRoute></div> },
    {path:'/about', element:<div>About Page</div> },
    {path:'/contact', element:<div>Contact Page</div> },
    {path:'/login', element:<Login /> },
    {path:'/register', element:<Register /> },
  ]
}

])



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    <ToastContainer position='top-right' autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="light"/>
  </StrictMode>,
)
