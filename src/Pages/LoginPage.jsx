import React, { useRef } from 'react'
import { API } from '../Utils/URL'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
  let pochta1 =useRef()
  let parol1 =useRef()
  let location =useNavigate()
    
  
  async function handleLogin (e){
    e.preventDefault()
    let AllUsers =await  fetch(API + "users")
    let userJson = await AllUsers.json()
let findedUser = userJson?.data?.filter((item)=>item.email===pochta1.current.value)
if(findedUser.length !==0){
  if(findedUser[0].password ===parol1.current.value){
    localStorage.setItem("user",JSON.stringify(findedUser[0]))
location(`/admin/${findedUser[0]._id}`)
  }else{
    alert("sizda parol xato boldi")
  }
}else{
 location("/login")

}

  }
  return (
    <div className="Loginn">
            <div className='form_wrapper'>
      <form className='form' onSubmit={(e)=>handleLogin(e)} >
        <h1>Login</h1>
        <input ref={pochta1} type="email" placeholder='exempl@gmail.com' />
        <input ref={parol1} type="password" placeholder='password' />
        <button>login</button>
      </form>
    </div>
    </div>
  )
}

export default LoginPage
