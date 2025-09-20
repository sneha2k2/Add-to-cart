import React from 'react'
import { products } from '../data/productsArray'
import { useDispatch, useSelector } from 'react-redux'
import { store } from '../apps/store'    
import { CartAndTotal, DecreaseQty, IncreaseQty, deleteProduct } from '../Slices/cartslice'

function Products() {

    let {products}=useSelector((store)=>store.cart)
    let dispatch=useDispatch()

    return (
   <ol>
    {products.map(product=>{
        return <li key={product.id}>{product.pname} ------ {product.price}
        ---- <button onClick={()=>{
            dispatch(IncreaseQty(product.id))
            dispatch(CartAndTotal())
        }
        }>+</button>
        <span>{product.qty}</span>
        <button onClick={()=>
        {
          if(product.qty===1)
        {
            dispatch(deleteProduct(product.id))
        }
        dispatch(DecreaseQty(product.id))
        dispatch(CartAndTotal())
        }
        }>-</button> <button
        onClick={()=>{
            dispatch(deleteProduct(product.id))
        }}>delete</button>
        </li>
    })}
   </ol>
  )
}

export default Products