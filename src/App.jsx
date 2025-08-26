import React from 'react'
import Nav from './components/nav/Nav'
import { BrowserRouter, Route, Routes } from 'react-router';
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import Login_Signin from './Pages/LoginSignin';
import Footer from './components/footer/Footer';
import mens_banner from './assets/mens_banner.jpg';
import womens_banner from './assets/women_banner.avif';
import kids_banner from './assets/kids_banner.jpg';
import Checkout from './components/checkout/Checkout.jsx'
import PayPal from './components/paypal/PayPal.jsx';

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path='/' element={<Shop/>} />
        <Route path='/mens' element={<ShopCategory banner={mens_banner} category="men"/> }/>
        <Route path='/womens' element={<ShopCategory banner={womens_banner} category="women"/>}/>
        <Route path='/kids' element={<ShopCategory banner={kids_banner} category="kid"/>}/>
        <Route path='/product' element={<Product/>}/>
        <Route path='/product/:productId' element={<Product/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/login' element={<Login_Signin/>}/>
        <Route path='/checkout' element={<Checkout/>}/>
        <Route path='/paypal-payment' element={<PayPal/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
      
    </div>
  )
}

export default App;
