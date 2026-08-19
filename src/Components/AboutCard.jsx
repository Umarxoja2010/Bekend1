import React, { useEffect, useState } from 'react'
import { API } from '../Utils/URL'

function AboutCard() {
    const [aboutNumber, setaboutNumber] = useState([]) 

    useEffect(() => {
        getData()
    }, [])

    async function getData() {
        try {
            let fetchData = await fetch(API + "about-us_number")
            let json = await fetchData.json()
            console.log("Serverdan kelgan data:", json)  
            setaboutNumber(Array.isArray(json.data) ? json.data : [])  
        } catch (error) {
            console.error("Xatolik yuz berdi:", error) 
        }
    }

    return (
        <div className='about_numbers'>
            {aboutNumber.length > 0 ? ( 
                aboutNumber.map((item) => {
                    return (
                        <div className='about_card' key={item?._id}>
                            <div className='abou_card2'>
                                {/* Bolt: Added native lazy loading to defer offscreen images and reduce initial payload */}
                                <img src={item?.imageLink} alt="" loading="lazy" />
                                <h3>{item?.numbers}</h3>
                            </div>
                            <h4>{item?.title}</h4>
                        </div>
                    )
                })
            ) : (
                <p>Loading...</p> 
            )}
        </div>
    )
}

export default AboutCard
