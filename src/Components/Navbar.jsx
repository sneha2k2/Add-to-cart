import React from 'react'
import { useSelector } from 'react-redux'

function Navbar() {
    let {totalCartItems}=useSelector((store)=>{return store.cart})
  return (
    <nav>
        <h1>Cart:{totalCartItems}</h1>
    </nav>
  )
}

export default Navbar