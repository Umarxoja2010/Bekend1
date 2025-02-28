import React, { useEffect, useRef, useState } from 'react'
import { API } from '../Utils/URL'

function AdminAbout() {

    const [about,setabout]=useState(null)
    useEffect(()=>{
getData()
    },[])
async function getData (){
    let fetchData = await fetch(API+"about-us")
    let json =await fetchData.json()
    setabout(json.data[0])
}
let nomi =useRef()
let desc =useRef()
let link =useRef()
let rasm =useRef()
function updateAbout (e){
    e.preventDefault()
let tayyor = {
    title:nomi.current.value,
      description: desc.current.value,
      hyperlink: link.current.value,
      imageLink:rasm.current.value
};
fetch(API+"about-us/668f98c9751155477f6d485e",{
    method:"PUT",
    headers:{
        "Content-Type":"application/json"
    },
    body: JSON.stringify(tayyor)
 })

}


  return (
    <div>
        <h2>Admin About</h2>
      <form onSubmit={(e)=>updateAbout(e)}  className='form' >
        <h2>Update</h2>
        <h5>Title</h5>
        <input ref={nomi} type="text" defaultValue={about?.title} />
        <h5>Description</h5>
        <input ref={desc} type="text" defaultValue={about?.description} />
        <h5>Hyper link</h5>
        <input ref={link} type="text" defaultValue={about?.hyperlink} />
        <h5>Image link</h5>
        <input ref={rasm} type="text" defaultValue={about?.imageLink} />
        <button type="submit">Update</button>
      </form>
    </div>
  )
}

export default AdminAbout
