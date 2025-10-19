import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes/AppRoutes.jsx'
import ShopContextProvider from './context/ShopContextProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShopContextProvider><RouterProvider router={router}></RouterProvider></ShopContextProvider>
    
    {/* <App /> */}
  </StrictMode>,
)
