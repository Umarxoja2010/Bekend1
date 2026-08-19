import React, { useEffect, useState } from 'react'
import { API } from '../Utils/URL'

function About() {
    const [about,setabout]=useState(null)
    useEffect(()=>{
getData()
    },[])
async function getData (){
    let fetchData = await fetch(API+"about-us")
    let json =await fetchData.json()
    setabout(json.data[0])
}

  return (
    <div className='about'>
      <div className="about_content">
        <h2>{about?.title}</h2>
        <p>{about?.description}</p>
        <a href={about?.hyperlink}>Link</a>
      </div>
      {/* Bolt: Added native lazy loading to defer offscreen images and reduce initial payload */}
      <img src={about?.imageLink} alt="" loading="lazy" />
    </div>
  )
}

export default About
