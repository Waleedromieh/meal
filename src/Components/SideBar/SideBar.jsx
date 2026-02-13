import React, { useState } from 'react'
import logo from '../../assets/logo.png'
import { NavLink } from 'react-router-dom'
export default function SideBar() {
  const [ActiveItem, setActiveItem] = useState('Meals')


  const menuItems=[
    {id:'meals',label:'Meals'},
    {id:'Ingredients',label:'Ingredients'},
    {id:'Area',label:'Area'},
  ]



  return (<>
    <div className='bg-white max-w-sm h-screen sticky top-0'>
      <div>
        <img src={logo} alt="" />
      </div>
      <div className='flex flex-col space-y-4'>
        {menuItems.map((item)=>{
        return  <NavLink to={item.label} onClick={()=>{setActiveItem(item.label)}} key={item.id} className={`w-full flex items-center  py-4 px-6 rounded-2xl border duration-300
          ${ActiveItem==item.label?'bg-orange-500 text-white shadow-lg':'bg-white border-gray-200 text-black hover:border-orange-300'} `} >{item.label}</NavLink>
        })}
      </div>
    </div>
  
  
  </>
  )
}
