import React, { useEffect, useRef, useState } from 'react'
import { API } from '../Utils/URL'

function AdminAllService() {

    const[allServices,setallServices]= useState(null)
    useEffect(()=>{
    getAllservice()
    },[])
    async function getAllservice(){
    let fetchData=await fetch(API+"all-services")
    let json =await fetchData.json()
    setallServices(json.data[1])
    }
    let title =useRef()
    function updateALLservice (e){
        e.preventDefault()
        let redy={
            title: title.current.value,
            card_ref_id:[]
        }
        fetch(API+"all-services/666fe1d1691f82de3667076e",{
            method:"PUT",
            headers:{
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(redy)
        })
    }

  return (
    <div>
      <h2>Admin for ALL services</h2>
      <form onSubmit={(e)=>updateALLservice(e)} className='form'>
        <h2>Update</h2>
        <input ref={title} type="text" defaultValue={allServices?.title} />
        <button type="submit">Update</button>
      </form>
    </div>
  )
}

export default AdminAllService
