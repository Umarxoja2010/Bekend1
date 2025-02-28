import React, {  useEffect, useState } from 'react'
import { API } from '../Utils/URL'

function Service() {
    const [service,setservice] = useState(null)
useEffect(()=>{
getService()
},[])
async function getService (){
let fetchService =await fetch (API +"services")
let json = await fetchService.json()
setservice(json.data[0])
}
  return (
    <div className='service'>
      <h2>{service?.title}</h2>
      <p>{service?.description}</p>
      <div className="service_wrapper">

      </div>
    </div>
  )
}

export default Service
