import React, { useEffect, useState } from 'react'
import { API } from '../Utils/URL'

function AllCervices() {

    const[allServices,setallServices]= useState(null)
    const[allServicesCards,setallServicesCards]= useState(null)
useEffect(()=>{
getAllservice()
getAllserviceCards()
},[])
async function getAllservice(){
let fetchData=await fetch(API+"all-services")
let json =await fetchData.json()
setallServices(json.data[1])
}
async function getAllserviceCards(){
let fetchData=await fetch(API+"cards")
let json =await fetchData.json()
setallServicesCards(json.data)
}


  return (
    <div className='allService'>
      <div className="container">
        <h2>{allServices?.title}</h2>

        <div className="allservice_wrapper">
            {allServicesCards?.map((item)=>{
                return(
                    <div className="allservice_card" key={item._id}>
                    {/* Bolt: Added native lazy loading to defer offscreen images and reduce initial payload */}
                    <img src={item?.imageLink} alt="" loading="lazy" />
                    <h4>{item?.title}</h4>
                    <p>{item?.description}</p>
                </div>
                )
            })}
        </div>
      </div>
    </div>
  )
}

export default AllCervices
