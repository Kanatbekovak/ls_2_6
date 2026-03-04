import {create} from 'zustand'


export const useUsersStore = create((set) => {
    return {
        data: [],
        isLoading: false,
        error: null,

        fetchUsers: async()=> {
            set({isLoading:true})
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/posts")
                const posts = await response.json()

                set({data: posts})
            } catch {
                set({error: "ERROR"})
            }
            finally {
                set({isLoading: false})
            }
        }
    }
})