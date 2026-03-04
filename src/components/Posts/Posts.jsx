// import React, { useEffect } from 'react'
import { usePostsStore } from '../../zustand/posts-store';
import { useEffect } from 'react';

const Posts = () => {
    // const data = useSelector((state) => state.posts.data)
    // const isLoading = useSelector((state) => state.posts.isLoading)
    // const error = useSelector((state) => state.posts.error)

    const {data,isLoading,error,fetchPosts} = usePostsStore()
    // const dispatch = useDispatch()
    console.log(data);
    
    useEffect(() => {
        fetchPosts()
    },[fetchPosts])
    if(isLoading) {
        return <div>LOADING...</div>
    }

    if(error) {
        return <div>{error}</div>
    }
    
  return (
    <ul>
        {data?.slice(0,10).map((post) => (
            <li key={post.id}>
                {post.id}. {post.title}
            </li>
        ))}
    </ul>
  )
}

export default Posts