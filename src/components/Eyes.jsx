import React, { useEffect, useState } from 'react'

const Eyes = () => {

  let [rotate,setRotate]=useState(0);
  useEffect(()=>{
    window.addEventListener("mousemove",(e)=>{
      let mouseX = e.clientX;
      let mouseY = e.clientY;
      let deltaX = mouseX- window.innerWidth/2;
      let deltaY = mouseY-window.innerHeight/2;
      var angle = Math.atan2(deltaY,deltaX) * (180/Math.PI);
      setRotate(angle-180);
    })
  })
  return (
    <div className='eyes w-full h-screen overflow-hidden md:max-xl:h-[50vh]'>
        <div data-scroll data-scroll-speed="-.6" className='relative w-full h-full bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg")] bg-cover bg-centre md:max-xl:h-[50vh]'>
          <div className='absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%]  flex gap-10'>
            <div className='flex justify-center items-center w-[10vw] h-[10vw] bg-zinc-100 rounded-full'>
              <div className='relative w-2/3 h-2/3 bg-zinc-900 rounded-full'>
                <div style={{transform:`rotate(${rotate}deg)`}} className='line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-5' >
                  <div className='w-5 h-5 bg-zinc-100 rounded-full'></div>  
                </div>
              </div>
            </div>
            <div className='flex justify-center items-center w-[10vw] h-[10vw] bg-zinc-100 rounded-full'>
              <div className='relative w-2/3 h-2/3 bg-zinc-900 rounded-full'>
                <div style={{transform:`rotate(${rotate}deg)`}} className='line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-5  rotate-10' >
                  <div className='w-5 h-5 bg-zinc-100 rounded-full'></div>  
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Eyes