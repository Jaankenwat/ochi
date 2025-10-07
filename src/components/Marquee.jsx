import { motion } from 'framer-motion'
import { line } from 'framer-motion/client'
import React from 'react'

const Marquee = () => {
  
  return (
    <div data-scroll data-scroll-section data-scroll-speed=".05" className='w-full h-50vh rounded-2xl py-10 bg-[#004D43] '>
        <div className='text border-t-2 border-b-2 border-zinc-300 flex whitespace-nowrap overflow-visible'>
            <div className='flex'>
                <motion.h1 initial={{x:"0"}} animate={{x:"-100%"}} transition={{duration:10,ease:"linear",repeat:Infinity}}
                className='text-[15vw] leading-none font-["Founders Grotesk X-Cond"] uppercase pt-10 mb-10 font-bold px-5'>we are ochi
                </motion.h1>
                <motion.h1 initial={{x:"0"}} animate={{x:"-100%"}} transition={{duration:10,ease:"linear",repeat:Infinity}}
                className='text-[15vw] leading-none font-["Founders Grotesk X-Cond"] uppercase pt-10 mb-10 font-bold px-5'>we are ochi
                </motion.h1>
            </div>
        </div>
    </div>
  )
}

export default Marquee