import React, { useState } from 'react'
import productData from '../Katicha/About.json'
import ProductDisplay  from './ProductDisplay'

function Home() {
  let [Items, setItems] = useState(productData)
  return (
    <div className='grid grid-cols-3'>
       {
        Items.map((item,index)=> <ProductDisplay key={index} item={item}/> )
       }
    </div>
  )
}

export default Home