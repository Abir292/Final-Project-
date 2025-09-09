import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from "axios";


// get
export const getcommande=createAsyncThunk("commande/get", async()=>{
    try {
        let result=axios.get("http://localhost:5000/commande/");
        return result
    } catch (error) {
        console.log(error)
    }
})

//  add
export const addcommande=createAsyncThunk("commande/add", async(newcommande)=>{
    try {
        let result=axios.post("http://localhost:5000/commande/add/",newcommande);
        return result
    } catch (error) {
        console.log(error)
    }
})

// delete
export const deletecommande=createAsyncThunk("commande/delete", async(id)=>{
    try {
        let result=axios.delete(`http://localhost:5000/commande/${id}`);
        return result
    } catch (error) {
        console.log(error)
    }
})

// edit

export const editcommande=createAsyncThunk("commande/edit", async({id, edited})=>{
    try {
        let result=axios.put(`http://localhost:5000/commande/${id}`, edited);
        return result
    } catch (error) {
        console.log(error)
    }
})
const initialState = {
commandelist:[],
status:""
}

export const commandeSlice = createSlice({
  name: 'commande',
  initialState,
  reducers: {
    
  },

extraReducers: (builder) =>{
builder
.addCase(getcommande.pending,(state) =>{
   state.status="pending";
})
.addCase(getcommande.fulfilled,(state,action) =>{
   state.status="success";
   state.commandelist=action.payload.data.commandes;
})
.addCase(getcommande.rejected,(state) =>{
   state.status="fail";
})
.addCase(addcommande.pending,(state) =>{
   state.status="pending";
})
.addCase(addcommande.fulfilled,(state,action) =>{
   state.status="success";
   
})
.addCase(addcommande.rejected,(state) =>{
   state.status="fail";
})

.addCase(deletecommande.pending,(state) =>{
   state.status="pending";
})
.addCase(deletecommande.fulfilled,(state,action) =>{
   state.status="success";
   
})
.addCase(deletecommande.rejected,(state) =>{
   state.status="fail";
})
.addCase(editcommande.pending,(state) =>{
   state.status="pending";
})
.addCase(editcommande.fulfilled,(state,action) =>{
   state.status="success";
   
})
.addCase(editcommande.rejected,(state) =>{
   state.status="fail";
})
}
})

// Action creators are generated for each case reducer function
export const { t } = commandeSlice.actions

export default commandeSlice.reducer