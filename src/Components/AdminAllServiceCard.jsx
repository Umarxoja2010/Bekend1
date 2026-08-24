import React, { useEffect, useReducer, useRef, useState } from 'react'
import { API } from '../Utils/URL'

function AdminAllServiceCard() {
    const[id,setid] =useState("")
    const[findedCard, setFindedCard] =useState("")
      const[serviceCard,setServiceCard]= useState(null)
      const[ignore,forceUpdate]= useReducer((x)=>x+1,0)
      useEffect (()=>{
          getServiceCard()
      },[ignore])
    let nomi=useRef()
    let info=useRef()
    let rasmi=useRef()
    
    let upnomi=useRef()
    let upinfo=useRef()
    let uprasmi=useRef()
    
    
      async function getServiceCard(){
          let fetchData = await fetch(API+"cards");
          let json = await fetchData.json();
          setServiceCard(json.data);
          // Bolt: Removed forceUpdate() to prevent infinite loop since getServiceCard is called in useEffect depending on ignore.
      }
    async function createServiceCard(e){
      e.preventDefault()
      let tayyor ={
        title: nomi.current.value,
        description: info.current.value,
        referal:"referal",
        imageLink : rasmi.current.value,
      };
    
    await fetch(API+"cards",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify(tayyor)
    })
    nomi.current.value = ""
    info.current.value = ""
    rasmi.current.value = ""
    forceUpdate()
    }
    
    async function deleteServiceCard (e){
      await fetch(API+`cards/${e.target.id}`,{
        method:"DELETE"
      })
      forceUpdate()
    }
    let updateFormElem=useRef()
    
    function openUpdateForm(e){
    setid(e.target.id)
    updateFormElem.current.classList.add("show_update_form")
    let findedCard1=serviceCard?.find((item)=>item._id===e.target.id)
    setFindedCard(findedCard1)
    }
    async function updateServiceCard(e){
      e.preventDefault()
      let tayyor={
        title: upnomi.current.value,
          description: upinfo.current.value,
        referal:"referal",
          imageLink:uprasmi.current.value
      }
      await fetch(API+`cards/${id}`,{
        method:"PUT",
        headers:{
          "Content-Type":"application/json"
        },
        body: JSON.stringify(tayyor)
      })
      updateFormElem.current.classList.remove("show_update_form")
      forceUpdate()
    }
  return (
    <div>
        <h2>Admin for ALL services cards</h2>
    <div className='admin_wrapper'>
<div>
    <form onSubmit={(e)=>createServiceCard(e)}  className='form' >
        <h2>Create</h2>
        <h5>Title</h5>
        <input ref={nomi} type="text" placeholder='title' />
        <h5>Description</h5>
        <input ref={info} type="text" placeholder='description' />
      <h5>image Link</h5>  
        <input ref={rasmi} type="text" placeholder='imageLink' />
        <button type="submit">Create</button>
    </form>
</div>
<div>
<form onSubmit={(e)=>updateServiceCard(e)}  ref={updateFormElem}  className='form update_form'>
            <h3>Update</h3>
            <h5>Title</h5>
            <input ref={upnomi} type="text" defaultValue={findedCard?.title}  />
            <h5>Description</h5>
            <input ref={upinfo} type="text" defaultValue={findedCard?.description}  />
            <h5>Image link</h5>
            <input ref={uprasmi} type="text" defaultValue={findedCard.imageLink} />
           <button type="submit">Update</button>
        </form>
</div>
<div className='mini_wrapper'>
    {serviceCard?.map((item)=>{
      return(
        <div className="mini_card" key={item?._id}>
        <img width={30} src={item?.imageLink} alt="" />
        <div>
          <h4>{item?.title}</h4>
          <p>{item?.description}</p>
          <button  onClick={(e) => openUpdateForm(e)}  id={item._id}  >Update</button>
          <button onClick={(e) => deleteServiceCard(e)} id={item._id}>Delate</button>

        </div>
      </div>
      )
    })}

  </div>
    </div>
    </div>

  )
}

export default AdminAllServiceCard
