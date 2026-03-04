import React, { useEffect } from 'react'
import { useUsersStore } from '../../store/users-store'
import "./style.css"

const Users = () => {
    const {data,isLoading,error,fetchUsers} = useUsersStore()

    useEffect (()=>{
        fetchUsers()
    },[])
    if(isLoading){
        return <div>LOADING...</div>
    }
    if(error){
        return <div> 404 ERROR</div>
    }
  return (
    <div className='list'>
        {data?.map((user) =>(
            <div key={user.id} className='block'>
                <div>{user.id}</div>
                <div>{user.body}</div>
            </div>
        ))}
    </div>
  )
}

export default Users