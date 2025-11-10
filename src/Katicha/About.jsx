import React, { useContext } from 'react'
import { CartContext } from './CartContext.jsx'

function About() {
  let {Product} = useContext(CartContext)
  return (
    <>
    {Product.map((list,index)=>
    <div>
      <li>{list.disc}</li>
    </div>
  )}
    </>
  )
}

export default About