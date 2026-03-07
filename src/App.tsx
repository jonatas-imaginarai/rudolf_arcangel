import { createBrowserRouter } from 'react-router-dom'
import { Home } from './pages/Home'
import { Dashboard } from './pages/dashboard'
import { NewProduct } from './pages/dashboard/NewProduct'
import { Login } from './pages/Login'
import { ProductDetail } from './pages/ProductDetail'
import { Layout } from './components/Layout'
import { Register } from './pages/Register'

const router = createBrowserRouter ([
  {
    element: <Layout/>,
    children: [
      {
        path: '/',
        element: <Home/>
      },
      {
        path: '/producto/:id',
        element: <ProductDetail/>
      },
      {
        path: '/login',
        element: <Login/>
      },
      {
        path: '/register',
        element : <Register/>
      },
      {
        path: '/newproducto',
        element : <NewProduct/>
      },
      {
        path: '/dashboard',
        element: <Dashboard/>
      },
    ]
  }
])

export { router }
