import React from 'react'
import { Search } from 'lucide-react';
const Navbar = () => {
  return (
  <>
    <div className='w-full flex  justify-between px-10 py-6 '>
    
        <img src='greenmind.jpeg 'className=' h-8 object-contain'/>
        <img src='home.jpeg' className=' h-8 object-contain'/>
         <img src='icons.jpeg ' className=' h-8 object-contain'/>
        </div>
   
    <div className='w-[1250px] h-[512px] mt-[30px] ml-[96px] rounded-2xl bg-[#C1DCDC] flex flex-row'>
           <div className='w-1/2 h-[128px]'>
            <h1 className="font-['Poppins'] text-[64px] font-extrabold  leading-[64px] text-black w-[512px] mt-[30px] ml-[70px]">
        Buy your <br />
        dream plants
        </h1>
        <div className='flex flex-row gap-20 ml-[70px] mt-[30px]'>
            <h1 className='text-[15px]'><span className='text-[40px]'>50+</span><br/> Plant species</h1>
        <h1 className='text-[15px]'><span className='text-[40px]'>100+</span> <br/>costumers</h1>
        </div>
        <div className='bg-white flex items-center  w-[440px] h-[64px] rounded-[20px] mt-[30px] ml-[70px]'>
            <input placeholder='What are you looking for? ' className='ml-[10px]'/>
            <Search className='ml-[200px]'/>
        </div>
           </div>
           <div className='w-1/2'>
           <div className=' w-[450px] h-[400px] mt-[112px] bg-[#1E1E1E] rounded-tl-[200px] rounded-tr-[200px] rounded-bl-[200px] flex justify-center items-end'>
               <img src='plant.png' alt="img"   className='w-[411px] ml-[20px] '/>
           </div>
           
           </div>
    </div>
  </>
  )
}

export default Navbar