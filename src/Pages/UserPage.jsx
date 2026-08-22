import React, { useEffect, useState } from 'react'
import { API } from '../Utils/URL'

function UserPage() {
  const [users,setUsers] = useState(null)
  useEffect(()=>{
  getUsers()
},[])


  async function getUsers (){
    let fetchUsers =await fetch (API+"users")
    let json =await fetchUsers.json()
setUsers(json?.data)
  }


 async  function deleteUser (e){
await fetch(API+`users/${e.target.id}`,{
  method: "DELETE",
})
getUsers()
  }
  return (
    <div className='user_wrapper'>
        {users?.map((item)=>{
          return(
            <div className="user_card" key={item._id}>
            <h2>{item.username}</h2>
            <button id ={item._id} onClick={(e)=>deleteUser(e)}  >Delate</button>
          </div>
          )
        })}
    </div>
  )
}

export default UserPage
