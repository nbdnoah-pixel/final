import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import About from './pages/About'
import Stores from './pages/Stores'
import Confirmation from './pages/Confirmation'

export default function App(){return (<div className='min-h-screen font-sans'><header className='border-b'><div className='max-w-6xl mx-auto px-6 py-4 flex items-center justify-between'><Link to='/' className='text-2xl font-semibold'>DIANA</Link><nav className='hidden md:flex gap-6'><Link to='/products'>Products</Link><Link to='/about'>About</Link><Link to='/stores'>Stores</Link><Link to='/cart'>Cart</Link></nav></div></header><Routes><Route path='/' element={<Home/>}/><Route path='/products' element={<Products/>}/><Route path='/product/:id' element={<ProductDetail/>}/><Route path='/cart' element={<Cart/>}/><Route path='/checkout' element={<Checkout/>}/><Route path='/confirmation' element={<Confirmation/>}/><Route path='/about' element={<About/>}/><Route path='/stores' element={<Stores/>}/></Routes></div>)}
