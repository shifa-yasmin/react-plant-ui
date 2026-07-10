// import React from 'react'

const Hero = () => {
  return (
    <div className='ml-[96px] mt-[50px] flex flex-row gap-14'>
       <div className="flex gap-6 flex-col">
         <h1 className='font-["Poppins"] font-bold font-[700px] text-[34px]'>Best Selling<br/>Planets</h1>
         <p className=' font-["Poppins"] text-[#1E1E1E80] text-[18px] font-[500px] font-medium'>Easiest way to<br/> healthy life by buying<br/> your favorite plants </p>
         <button className="bg-[#C1DCDC] rounded-2xl w-[168px] h-[51px]">See more </button>
       </div>
       <img src="Frame1.jpeg" className='w-[299px] h-[363]'/>
         <img src="Frame2.jpeg" className='w-[299px] h-[363]'  />
          <img src="Frame3.jpeg" className='w-[299px] h-[363]'/>

    </div>
  )
}



export default Hero