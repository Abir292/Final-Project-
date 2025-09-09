import { configureStore } from '@reduxjs/toolkit'
import  productSlice  from './productSlice'
import commandeSlice  from './commandeSlice'
import userSlice from './userSlice'


export const store = configureStore({
  reducer: {
    user:userSlice,
  product:productSlice,
  commande:commandeSlice
  },
})