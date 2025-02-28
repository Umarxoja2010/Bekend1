import React, { useEffect, useRef, useState } from 'react'
import { API } from '../Utils/URL'

function AdminHero() {
  const [hero,sethero] = useState(null)
let title =useRef()
let desc=useRef()
let photo =useRef()

    useEffect (()=>{
        getHero ()
    },[])
    async function getHero (){
        let fetchHero =await fetch (API+"headers")
        let json = await fetchHero.json() 
        sethero(json.data[0]);
    }
 async function updateHero (e){
  e.preventDefault()
  let ready ={
    title: title.current.value,
    description: desc.current.value,
    imageLink: photo.current.value
  }
  await fetch(API+"headers/666fd2a7047f1c41557d23f8",{
    method:"PUT",
    headers:{
      "Content-Type":"application/json"
    },
    body: JSON.stringify(ready)
 })
 }
  return (
    <div className='form_wrapper'>
      <h2>Hero Admin</h2>
      <form onSubmit={(e)=>updateHero(e)} className=' form'>
        <h3>Update</h3>
        <h5>Title</h5>
        <input ref={title} type="text" defaultValue={hero?.title} />
        <h5>Description</h5>
        <input ref={desc} type="text" defaultValue={hero?.description} />
        <h5>Image link</h5>
        <input ref={photo} type="text" defaultValue={hero?.imageLink} />
        <button type="submit">Update</button>
      </form>
    </div>
  )
}

export default AdminHero
