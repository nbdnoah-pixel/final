import React from 'react'
import { Link } from 'react-router-dom'
import { products } from '../products'
export default function Products(){return (<div className='max-w-6xl mx-auto px-6 py-12'><h1 className='text-2xl font-semibold mb-6'>Products</h1><div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>{products.map(p=> (<div key={p.id} className='border rounded overflow-hidden'><img src={p.image} className='w-full h-64 object-cover'/><div className='p-4'><h3 className='font-medium'>{p.name}</h3><p className='text-sm text-slate-600'>${p.price}</p><div className='mt-4 flex gap-2'><Link to={'/product/'+p.id} className='text-sm underline'>View</Link></div></div></div>))}</div></div>)}
