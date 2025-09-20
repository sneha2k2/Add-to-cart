import { createSlice } from "@reduxjs/toolkit"
import { products } from "../data/productsArray"

let initialState={
    products:products,
    totalCartItems:4,
    totalCartAmount:10000
}



let cartSlice=createSlice({
    name:"basket",
    initialState,
    reducers:{
        deleteProduct:(cstate,action)=>{
            
            let {payload:deleteId}=action

            let filteredProducts=cstate.products.filter(product=>{
                return product.id!== deleteId
            })
        
            cstate.products=filteredProducts;
        },
        IncreaseQty:(cstate,action)=>{
            let qtyId=action.payload
            let updateQty=cstate.products.map((product)=>{
                if(product.id===qtyId){
                    product.qty=product.qty+1;
                    return product
                }
                return product
            })
            cstate.products=updateQty
        },
        DecreaseQty:(cstate,action)=>{
            let qtyId=action.payload
            let updatesQty=cstate.products.map((product)=>{
                if(product.id===qtyId){
                    product.qty=product.qty-1;
                    return product
                }
                return product
            })
            cstate.products=updatesQty 
    },
    CartAndTotal:(cstate,action)=>{
        let TotalValue=cstate.products.reduce((a,b)=>
        {
            return a+b.qty
        },0)
        cstate.totalCartItems=TotalValue

        let TotalAmount=cstate.products.reduce((a,b)=>
            {
                return a+b.price*b.qty;
            
            },0) 
            cstate.totalCartAmount=TotalAmount
    },
}})

export let {deleteProduct,IncreaseQty,DecreaseQty,CartAndTotal,TotalCartAmount}=cartSlice.actions
export default cartSlice.reducer;