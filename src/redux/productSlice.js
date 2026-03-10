import { createSlice } from "@reduxjs/toolkit";
export const productSlice=createSlice({
    name:'product',
    initialState:{
        product:[]
    },
    reducers:{
        setProducts:(state,actions)=>{
            state.product=actions.payload;
        }
    }

});
export const {setProducts} =createSlice;
export default productSlice.reducer