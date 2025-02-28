import React, { useEffect, useRef, useState } from 'react'
import { API } from '../Utils/URL'

function AdminService() {

  const [service,setservice] = useState(null)

  let nomi = useRef()
  let info = useRef()

  useEffect(()=>{
  getService()
  },[])
  async function getService (){
  let fetchService =await fetch (API +"services")
  let json = await fetchService.json()
  setservice(json.data[0])
  }
function updateService  (e) {

    e.preventDefault()
    
    let tayyor ={
      title:nomi.current.value,
      description:info.current.value
    }
    fetch(API+"services/666fdd54e522b23994263bd9",{
      method:"PUT",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify(tayyor)
})
}
  return (
    <div>
        <h2>Service Admin</h2>
      <form onSubmit={(e)=>updateService(e)} className='form' >
        <h3>Update</h3>
        <h5>Title</h5>
        <input ref={nomi} type="text" defaultValue={service?.title}  />
        <h5>Description</h5>
        <input ref={info} type="text" defaultValue={service?.description } />
        <button type="submit">Update</button>
      </form>
    </div>
  )
}

export default AdminService
