import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"

 export const fetchPosts = createAsyncThunk (
    "fetch/posts",
    async() => {
        const responce = await fetch('https://jsonplaceholder.typicode.com/posts')
        return await responce.json()
    }
)
const postsSlice = createSlice({
    name: 'posts',
    initialState: {
        data: [],
        isLoading: false,
        error: null
    },
    reducers: {},
    extraReducers : (builder) => {
        builder
        .addCase(fetchPosts.pending,(state) => {
            state.isLoading = true;
        })
        .addCase(fetchPosts.fulfilled,(state,action) => {
            // action: {type: '', payload: []}
            state.isLoading = false;
            state.data = action.payload;
        })
        .addCase(fetchPosts.rejected,(state) => {
            // action: {type: '', payload: []}
            state.isLoading = false
            state.error = "ошибка при загрузке данных"
        })
    }
})

export default postsSlice.reducer