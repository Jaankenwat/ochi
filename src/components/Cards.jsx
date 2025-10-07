import React from 'react'

const Cards = () => {
  return (
    <div className='w-full max-h-screen bg-zinc-900 flex items-center gap-10 px-12 py-15 md:max-xl:flex-col' >
        <div className='cardContainer h-[50vh] w-1/2 flex md:max-xl:w-full' >
            <div className='card relative rounded-xl w-full h-full bg-[#004D43] flex justify-center items-center' >
                <img src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
                <button className='absolute left-10 bottom-8 border-[1px] border-zinc-100 px-2 py-1 rounded-full text-sm' >2019-2025</button>
            </div>
        </div>
        <div className='cardContainer h-[50vh] w-1/2 flex gap-10 md:max-xl:w-full md:max-xl:flex-col' >
            <div className='card relative rounded-xl w-1/2 h-full bg-[#212121] flex justify-center items-center md:max-xl:w-full' >
                <img src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
                <button className='absolute left-10 bottom-8 border-[1px] border-zinc-100 px-2 py-1 rounded-full tracking-tighter text-sm' >RATING5.0 ON CLUTCH</button>
            </div>
            <div className='card relative rounded-xl w-1/2 h-full bg-[#212121] flex justify-center items-center md:max-xl:w-full' >
                <img className='h-1/4 ' src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
                <button className='absolute left-10 bottom-8 border-[1px] border-zinc-100 px-2 py-1 rounded-full tracking-tighter text-sm' >BUSINESS BOOTCAMP ALUMINI</button>
            </div>
        </div>
    </div>
  )
}

export default Cards