import { createSlice } from "@reduxjs/toolkit";


const wishlistSlice = createSlice({

    name: "wishlist",
    initialState: {
        wishlist: []
    },
    reducers: {
        addTowishlist: (state, action) => {
            state.wishlist.push(action.payload)
        },
        removewishlist: (state, action) => {
            state.wishlist = state.wishlist.filter(item=>item.id!==action.payload)
        }
    }

})

export const { addTowishlist, removewishlist } = wishlistSlice.actions
export default wishlistSlice.reducer