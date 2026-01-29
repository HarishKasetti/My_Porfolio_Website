import React from 'react'
import { workData, assets } from '@/assets/assets'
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

const Work = () => {
  return (
    <motion.div
      id="work"
      className="w-full px-[12%] py-10 scroll-mt-20 dark:bg-[#0b0d11] dark:text-white"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.25 }}
    >
        <motion.h4 variants={itemVariants} className="text-center mb-2 text-lg font-Ovo text-gray-700 dark:text-gray-300">My Portfolio</motion.h4>
        <motion.h2 variants={itemVariants} className="text-center text-5xl font-Ovo text-gray-900 dark:text-white">My Latest Work</motion.h2>
        <motion.p variants={itemVariants} className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo text-gray-700 dark:text-gray-300'>
            Here are some of the projects I have worked on. I am always looking for new challenges to take on. Explore my work below!
        </motion.p>

        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {workData.map((project, index) => (
                <motion.div variants={itemVariants} key={index} className="relative h-48 sm:h-52 md:h-56 rounded-xl overflow-hidden">
                    <div className="peer absolute inset-0 z-10" />

                    <div
                        style={{ backgroundImage: `url(${typeof project.bgImage === 'string' ? project.bgImage : project.bgImage.src})` }}
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 peer-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-black/10 dark:bg-black/30 transition-colors duration-300 peer-hover:bg-black/25" />
                    <div className="absolute inset-0 rounded-xl ring-1 ring-black/5 dark:ring-white/10 transition-all duration-300 peer-hover:ring-amber-400 peer-hover:ring-2" />

                    <div className="group absolute left-3 right-3 bottom-3 z-20 rounded-xl bg-white dark:bg-[#141821] border border-gray-300 dark:border-white/10 shadow-sm dark:shadow-black/40 px-4 py-3 flex items-center justify-between transition-all duration-300 hover:bg-[#fcf4ff] dark:hover:bg-white/5 hover:shadow-lg">
                        <div className="min-w-0">
                            <h3 className="font-Ovo text-base text-black dark:text-white truncate">{project.title}</h3>
                            <p className="font-Ovo text-xs text-black/80 dark:text-gray-400 truncate">{project.description}</p>
                        </div>

                        {project.link ? (
                            <a
                                href={project.link}
                                className="ml-3 flex items-center justify-center w-9 h-9 rounded-full bg-gray-500 dark:bg-white/15 transition-all duration-300 group-hover:bg-yellow-500 group-hover:rotate-45 group-hover:scale-110 group-hover:shadow-lg"
                            >
                                <Image src={assets.send_icon} alt="open project" className="w-4 h-4 dark:invert" />
                            </a>
                        ) : (
                            <div className="ml-3 flex items-center justify-center w-9 h-9 rounded-full bg-gray-300 dark:bg-white/10 transition-all duration-300 group-hover:bg-yellow-500 group-hover:rotate-45 group-hover:scale-110 group-hover:shadow-lg">
                                <Image src={assets.send_icon} alt="open project" className="w-4 h-4 dark:invert" />
                            </div>
                        )}
                    </div>

                </motion.div>
            ))}
        </motion.div>
        <motion.div variants={itemVariants} className="flex justify-center mt-8">
            <a href="" className="inline-flex items-center justify-center gap-2 px-4 py-1 border-2 border-gray-300 dark:border-white/20 rounded-full text-gray-600 dark:text-gray-300 hover:text-amber-500 hover:border-amber-500 transition-all duration-300">
                Show more <Image src={assets.right_arrow_bold} alt="arrow" className="w-4 h-4 dark:invert" />
            </a>
        </motion.div>

    </motion.div>
  )
}

export default Work