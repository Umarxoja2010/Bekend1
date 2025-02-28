import React from 'react'
import AdminHero from '../Components/AdminHero'
import { NavLink } from 'react-router-dom'
import AdminService from '../Components/AdminService'
import AdminServiceCard from '../Components/AdminServiceCard'
import AdminAbout from '../Components/AdminAbout'
import AdminAboutNumbers from '../Components/AdminAboutNumbers'
import AdminAllService from '../Components/AdminAllService'
import AdminAllServiceCard from '../Components/AdminAllServiceCard'

function AdminPage() {
  let  person =JSON.parse(localStorage.getItem("user"))
  return (
    <main className='admin'>
      <h1 className='admin_name'>Assalomu aleykum  {person.username}</h1>
      <h4 className='admin_email'>email:{person.email}</h4>
      <div className="container">
<NavLink  to="/users" >USERS</NavLink>
<AdminHero/>
<AdminService/>
<AdminServiceCard/>
<AdminAbout/>
<AdminAboutNumbers/>
<AdminAllService/>
<AdminAllServiceCard/>
</div>
    </main>
  )
}

export default AdminPage
