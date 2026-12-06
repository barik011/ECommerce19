import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import axios from 'axios'
import moment from 'moment'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import router from './routes/index.jsx'
import 'moment-timezone'

axios.defaults.baseURL = import.meta.env.VITE_API_URL

axios.interceptors.request.use((req)=>{
  req.headers.authorization = ""
  req.headers.timezone = moment.tz.guess(true)
  req.headers['Accept-Language']='en'
  return req;
})
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
