import React from 'react'

const About = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.05" className='w-full p-20 bg-[#CDEA68]'>
        <h1 className='font-["Neue Montreal"] text-[3.8vw] leading-none tracking-tight text-black font font-regular capitalize '>We craft category-defining presentations, brand identities, and digital experiences that drive funding, sales, and market leadership.</h1>
        <div className='border-t-2 border-white mt-12 flex text-black '>
            <div className='w-1/2'>What you can expect:</div>
            <div className='w-1/2'>
                <div className='w-1/2 py-4 font-["Neue Montreal"]'>We don't just make slides. We shape strategy, storytelling, design scalable brand systems, and build presentations that make people say: "I want in!" <br /> <br /> Our clients make the world go round – from deep tech, aerospace and robotics to music festivals and Michelin-starred restaurants. <br /> <br /> Since 2019, we've been the go-to partner for Yahoo, Medallia, Uber, Lexus, Salience Labs, Trawa and AllThingsGo.</div>
            </div>
            <div className='w-1/4 flex justify-start items-end'>
                <p className='mb-6'>S: <br /><br />
                Instagram <br />
                Behance <br />
                Facebook <br />
                Linkedin</p>
            </div>
        </div>
        <div className='w-full border-t-[1px] pt-4 mt-20 border-[#a1b5662] flex items-start justify-center'>
            <div className='w-1/2'>
                <h1 className='text-5xl text-black font-regular'>How we can help:</h1>
                <button className='text-md flex uppercase gap-10 items-center bg-zinc-900 text-white px-7 py-4 mt-8 rounded-full font-regular'>READ MORE 
                    <div className='w-2 h-2 bg-zinc-100 rounded-full'></div>
                </button>
            </div>
            <div className='w-1/2'>
                <img src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-663x469.jpg" alt="" className='h-full w-full rounded-2xl' />
            </div>

        </div>
    </div>
  )
}

export default About