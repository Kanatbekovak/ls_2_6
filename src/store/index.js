import { configureStore, ReducerType} from '@reduxjs/toolkit'
import postsReducer from "./posts-slice.js"

export default configureStore({
    reducer: {
        posts: postsReducer,
    }
})