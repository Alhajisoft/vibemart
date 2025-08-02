import { products } from '../../productContent';
import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    items: products,
    filteredItems: products,
    searchTerm: "",
    selectedCategory: 'All'
};

//search product and search category
const filteredProducts = (state) => {
    return state.items.filter((product) => {
        const matchSearch = product.title.toLowerCase()
            .includes(state.searchTerm.toLowerCase());
        const matchCategory = state.selectedCategory === 'All' || product.category === state.selectedCategory;
        return matchSearch && matchCategory;
    });
};

const productSlice = createSlice({
    name: "Products",
    initialState,
    reducers: {
        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
            state.filteredItems = filteredProducts(state)
        },
        setSelectedCategory: (state, action) => {
            state.searchTerm = action.payload;
            state.filteredItems = filteredProducts(state);
        }
    }
});

export const { setSearchTerm, setSelectedCategory } = productSlice.actions;
export default productSlice.reducer;


