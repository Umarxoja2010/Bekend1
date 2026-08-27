import React, { useEffect, useRef, useState } from 'react'
import { API } from '../Utils/URL'
import { useNavigate } from 'react-router-dom'

function RegisterPage() {
let location = useNavigate()
  const [allUser,setaAllUsers] =useState (null)

let ism =useRef(null)
let tel =useRef(null)
let pochta =useRef(null)
let parol =useRef(null)
useEffect(()=>{
getUsers()
},[]) // Added empty dependency array to prevent infinite re-render loop

 async function getUsers(){
  let fetchUsers =await fetch(API+"users")
  let json =await fetchUsers.json()
  setaAllUsers(json.data)
 }

async  function handleSubmit(e) {
  e.preventDefault();



  let ready = {
      username: ism.current.value,
      phone_number: tel.current.value,
      email: pochta.current.value,
      password: parol.current.value,
      imageLink: "https://picsum.photos/100/100",
  };

  
let finedUser=allUser?.filter((item)=>item.email === pochta.current.value)
if(finedUser.length === 0){
 await  fetch(API + "users", {
    method: 'POST',
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify(ready),
})
 let AllUsers =await  fetch(API + "users")
 let userJson = await AllUsers.json()
console.log(userJson);
let userIteself = userJson?.data?.find((user)=>user.email===  pochta.current.value)

localStorage.setItem("user",JSON.stringify(userIteself))
location(`/admin/${userIteself._id}`)


 alert('Siz royxatdan muvoffaqiyatli otdingiz')

}else{
  alert("Siz Ro'yxatda o'tgansiz ,iltimos Loginga o'ting")
location("/login")
}


}

  return (
    <div className='Registerr'>
      <div  className='form_wrapper'>
      <form className='form' onSubmit={(e)=>handleSubmit(e)} >
        <h2>Register</h2>
        <input ref={ism} type="text" placeholder='John Doe' />
        <input ref={tel} type="tel" placeholder='+998979032350'  />
        <input ref={pochta} type="email" placeholder='exempl@gmail.com' />
        <input ref={parol} type="password" placeholder='password' />
        <button>Register</button>
      </form>
      </div>
    </div>
  )
}

export default RegisterPage
