import {create} from 'zustand'
// import { fetchPosts } from '../store/posts-slice'


export const usePostsStore = create((set) => {
    return {
        data: [],
        isLoading: false,
        error:null,

        fetchPosts: async () => {
            set({isLoading: true})
            try {
                const responce = await fetch('https://jsonplaceholder.typicode.com/posts')
                const posts = await responce.json()

                set({ data: posts})
           } catch {
                set({error: "fetch error"})
           }
           finally {
            set({isLoading: false})
           }
        }
    }
} )