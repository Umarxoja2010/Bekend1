import React, { useEffect, useState } from 'react'
import { API } from '../Utils/URL'

function ServiceCard() {


    const[serviceCard,setServiceCard]= useState(null)
    useEffect (()=>{
        getServiceCard()
    },[])



    async function getServiceCard(){
        let fetchData = await fetch(API+"content-services");
        let json = await fetchData.json();
        setServiceCard(json.data);
    }
  return (
<div className='service_wrapper'>
    {serviceCard?.map((item )=>{
            <h1>Service Card</h1>
        return(
<div className='serviceCard' key={item?._id}>
      {/* Bolt: Added native lazy loading to defer offscreen images and reduce initial payload */}
      <img width={40} src={item?.imageLink} alt="" loading="lazy" />
      <div>
        <h4>{item?.title}</h4>
        <p>{item?.description}</p>
      </div>
    </div>
        )
    })}
    </div>
  )
}

export default ServiceCard
