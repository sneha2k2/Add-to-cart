import React from 'react'
import { useSelector } from 'react-redux'
import { store } from '../apps/store'

function Total() {
    let {totalCartAmount}=useSelector((store)=>{
        return store.cart
    })
  return (
    <div>
        <h1>TotalAmount:{totalCartAmount}</h1>
    </div>
  )
}
export default Total 