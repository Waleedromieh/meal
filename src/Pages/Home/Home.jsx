import React, { useEffect, useState } from 'react'
import logo from '../../assets/logo.png'
import axios from 'axios'
export default function Home() {

  const [activeCategory, setactiveCategory] = useState('All')
  const [Recipies, setRecipies] = useState([])
  const categories=[
    'All',
    'Beef',
    'BreakFast',
    'Chicken',
    'Goat',
    'Lamb'
  ]


 async function getRecipies(){
  let {data}=await  axios.get(`https://themealdb.com/api/json/v1/1/search.php?s=${activeCategory=='All'?'':activeCategory}`)
  setRecipies(data.meals)
  
  
  }
useEffect(() => {
    getRecipies()
}, [activeCategory])


  

  return (
    <>
<div className='min-h-screen bg-blue-50 w-full'>
    <h1 className='text-orange-500 text-5xl font-bold italic my-7 mx-6'>Learn, Cook, Eat Your Food</h1>

    <div className='px-5 py-5 flex flex-wrap gap-3 my-10'>
        {categories.map((item)=>{
          return  <button key={item} onClick={()=>{setactiveCategory(item)}} className={` px-6 py-2  rounded-2xl border font-bold border-gray-300 text-gray-700  hover:border-gray-500 duration-300
                ${activeCategory==item?'bg-black text-white':'bg-white'}
          `}>
            {item}
          </button>
        })}

    </div>

    {Recipies?<div className=' grid grid-cols-4 gap-8 my-6 px-6 '>
        {Recipies.map((item)=>{
          return<div  key={item.idMeal} className=' bg-white flex flex-col items-center rounded-2xl shadow-2xl relative my-7 hover:scale-105 duration-300' >
          <div className='h-56 w-56 border-4 rounded-full relative top-[-15%] overflow-hidden'>
            <img src={item.strMealThumb} alt={item.strMeal} />
          </div>
          <h2 className='my-5 text-3xl font-bold'>{item.strMeal}</h2>

          <span className='my-6 text-green-500 font-semibold'>{item.strArea}</span>

          <button className='bg-green-500 px-9 py-3 rounded-3xl my-4 hover:bg-green-700 duration-300 text-white'>Click here</button>
        </div>
        })}
        
    </div>:'Loading'}


</div>
    </>
  )
}
