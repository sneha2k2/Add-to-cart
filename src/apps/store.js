import { configureStore } from "@reduxjs/toolkit"
import cartReducer from '../Slices/cartslice'

let store=configureStore({
    reducer:{ 
        "cart":cartReducer,
    }
 })

export {store}