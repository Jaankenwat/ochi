import { motion, useAnimation } from 'framer-motion'
import React from 'react'

const Featured = () => {
    const cards = [useAnimation(), useAnimation()];
    const handleHover = (index) => {
        cards[index].start({ y: "0" })
    }
    const handleHoverEnd = (index) => {
        cards[index].start({ y: "100%" })
    }
    return (
        <div className='w-full pt-20'>
            <div className='w-full px-20 border-b-[1px] border-zinc-700 pb-10'>
                <h1 className='font-["Neue Montreal"] text-6xl tracking-tight'>Featured projects</h1>
            </div>
            <div className='px-20'>
                <div className='cards relative w-full flex gap-10 mt-10 md:max-xl:flex-col'>
                    <motion.div onHoverStart={()=>handleHover(0)} onHoverEnd={()=>handleHoverEnd(0)} className='cardcontainer relative w-1/2 z-[99] md:max-xl:w-full'>
                        <h1 className='absolute flex overflow-hidden font-semibold text-[#CDEA68] text-7xl leading-none tracking-tight left-full top-1/2 -translate-x-1/2 -translate-y-1/2 z-[1000] capitalize'>
                            {"FYDE".split('').map((item, index) =>
                                <motion.span initial={{ y: "100%" }} animate={cards[0]} transition={{ ease: [0.22, 1, 0.36, 1], delay: index * .05 }} className='inline-block' >{item}</motion.span>
                            )}
                        </h1>
                        <div className='card w-full h-full rounded-xl overflow-hidden'>
                            <img className='w-full h-full bg-center bg-cover' src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-663x551.png" alt="" />
                        </div>
                    </motion.div>
                    <motion.div onHoverStart={()=>handleHover(1)} onHoverEnd={()=>handleHoverEnd(1)} className='cardcontainer relative w-1/2 z-[99] md:max-xl:w-full'>
                        <h1 className='absolute flex overflow-hidden font-semibold text-[#CDEA68] text-7xl leading-none tracking-tight right-full bottom-1/2 translate-x-1/2 translate-y-1/2 z-[1000] capitalize'>
                            {"VISE".split('').map((item, index) => 
                            <motion.span initial={{ y: "100%" }} animate={cards[1]} transition={{ ease: [0.22, 1, 0.36, 1], delay: index * .05 }}>{item}</motion.span>)}
                        </h1>
                        <div className='card w-full h-full rounded-xl overflow-hidden'>
                            <img className='w-full h-full bg-center bg-cover' src="https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png" alt="" />
                        </div>
                    </motion.div>
                </div>
            </div>

        </div>
    )
}

export default Featured