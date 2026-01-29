import React from 'react'
import { serviceData, assets } from '@/assets/assets'
import Image from 'next/image'
import { motion } from "motion/react"

const containerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut", staggerChildren: 0.12 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } }
};

const Services = () => {
  return (
    <motion.div
      id="services"
      className="w-full px-[12%] py-10 scroll-mt-20 dark:bg-[#0b0d11] dark:text-white"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.25 }}
    >
        <motion.h4 variants={itemVariants} className="text-center mb-2 text-lg font-Ovo text-gray-700 dark:text-gray-300">What I Offer</motion.h4>
        <motion.h2 variants={itemVariants} className="text-center text-5xl font-Ovo text-gray-900 dark:text-white">My Services</motion.h2>
        <motion.p variants={itemVariants} className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo text-gray-700 dark:text-gray-300'>

            Here are some of the services I offer to help bring your ideas to life.I am always looking for new challenges to take on.
        </motion.p>
        <motion.div variants={itemVariants} className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 my-10 '>
            {serviceData.map(({icon, title, description,link}, index) => (
                <motion.div variants={itemVariants} key={index} className='border border-gray-400 dark:border-white/15 hover:shadow-lg dark:hover:shadow-black/40 px-8 py-12 rounded-lg cursor-pointer hover:scale-105 transition-all duration-300 bg-white/70 dark:bg-white/5'>
                    <Image src={icon} alt={title} className='w-10 dark:invert' />
                    <h3 className='text-lg my-4 text-gray-700 dark:text-gray-100'>{title}</h3>
                    <p className='text-sm text-gray-600 dark:text-gray-400 leading-5'>{description}</p>
                    <a href={link} className='text-sm text-blue-600 dark:text-amber-400 hover:underline'>Read more
                        <Image src={assets.right_arrow} alt="arrow" className='w-4 inline-block ml-1 dark:invert' />
                    </a>
                </motion.div>
            ))}
        </motion.div>

    </motion.div>
  )
}

export default Services