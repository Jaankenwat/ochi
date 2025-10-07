import { motion } from 'framer-motion';
import React from 'react'
import { FaArrowUp } from "react-icons/fa6";

const LandingPage = () => {

    return (
        <div data-scroll data-scroll-section data-scroll-speed="-.3" className='w-full max-h-screen bg-zinc-900 pt-1'>
            <div className='textstructure mt-40 px-20'>
                {["we create", "eye opening", "presentations"].map((item, index) => {
                    return (
                        <div key={index} className='masker'>
                            <div className='w-fit flex items-end '>
                                {index===1 && (
                                    <motion.div initial={{width:0}} animate={{width:"8vw"}} transition={{ease:[0.65, 0, 0.35, 1], duration:1}} className='mr-1vw rounded-md w-[8vw] h-[5.7vw] bg-green-500 relative top-[0.33vw]'>
                                    <img className='w-full h-full bg-center bg-cover rounded-md' src="https://imgs.search.brave.com/5NWCT0-Jk4_tLDpal_F6O18RsHm1PqgHSzwnTOwt6bo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wdWJs/aWNkb21haW52ZWN0/b3JzLm9yZy90bl9p/bWcvMTM4MDQwOTIw/OS5wbmc" alt="" />
                                    </motion.div>
                                )}
                                <h1 className='uppercase text-[7.5vw] font-["Founders Grotesk X-Cond"] leading-[6vw] tracking-tighter font-bold'>{item}</h1>
                            </div>
                    </div>
                    )     
                })}
            </div>
            <div className='border-t-2 border-zinc-800 mt-32 flex justify-between px-20 py-4'>
                {["Presentation and storytelling agency", "For innovation teams and global brands"].map((item,index)=>(
                    <p key={index} >{item}</p>
                ))}
                <div className='start flex items-center gap-1'>
                    <div className='px-3 py-1 border border-zinc-700 rounded-full uppercase font-light text-sm'>Start the project</div>
                    <div className='w-8 h-8 border border-zinc-700 rounded-full flex items-center justify-center'>
                        <span className='rotate-45'>
                        <FaArrowUp/>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LandingPage