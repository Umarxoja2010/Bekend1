import React, { useEffect, useState } from 'react'
import { API } from '../Utils/URL'

function Hero() {
const [hero,sethero] = useState(null)
    useEffect (()=>{
        getHero ()
    },[])
    async function getHero (){
        let fetchHero =await fetch (API+"headers")
        let json = await fetchHero.json() 
        sethero(json.data[0]);
    }
    console.log(hero);
    




  return (
<section className='hero' style={{backgroundImage:`url(${hero?.imageLink})`}}  >
    <div className="container" >
<h4>{hero?.title}</h4>
<h1>{hero?.description}</h1>
<button>Наши проекты</button>
    </div>
</section>
  )
}

export default Hero
