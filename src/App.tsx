import { BrowserRouter, Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage'
import { DashboardPage } from './pages/DashboardPage'
import { NewProductPage } from './pages/NewProductPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { CartPage } from './pages/CartPage'
import { ProductPage } from './pages/ProductPage'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={ <HomePage /> } />
        <Route path='/dashboard' element={ <DashboardPage /> } />
        <Route path='/product/:prodId' element={ <ProductPage /> } />
        <Route path='/newproduct' element={ <NewProductPage /> } />
        <Route path='/login' element={ <LoginPage /> } />
        <Route path='/register' element={ <RegisterPage /> } />
        <Route path='/cart' element={ <CartPage /> } />
      </Routes>
    
    
    </BrowserRouter>
  )
}

export default App