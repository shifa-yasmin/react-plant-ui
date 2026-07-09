import React from 'react'

const Navbar = () => {
  return (
  <>
    <div className='w-full flex  justify-between px-10 py-6 '>
    
        <img src='greenmind.jpeg 'className=' h-8 object-contain'/>
        <img src='home.jpeg' className=' h-8 object-contain'/>
         <img src='icons.jpeg ' className=' h-8 object-contain'/>
        </div>
   
    <div className='w-[1250px] h-[512px] mt-[30px] ml-[96px] rounded-2xl bg-[#C1DCDC] flex flex-col'>
           <div className='w-[512px] h-[128px]'>
            <h1 className='font-["Poppins"] font-bold text-["72px"]' >Buy your <br/>dream plants</h1>
           </div>
           {/* <div>
            <img src='flower.jpeg'/>
           </div> */}
    </div>
  </>

  )
}

export default Navbar