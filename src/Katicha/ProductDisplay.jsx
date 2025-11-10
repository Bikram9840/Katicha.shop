import React, { useContext } from 'react'
import {CartContext} from './CartContext.jsx'

function ProductDisplay({item}) {
  let {dispatch} = useContext(CartContext)
  return (
    <div>
      <h1>{item.name}</h1>
      <img src={item.img}  />
      <span>{item.disc}</span>
      <br/>
      <button onClick={()=> dispatch({type: 'add', item:item})}>add</button>
    </div>
  )
}

export default ProductDisplay