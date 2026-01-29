import React from "react";
import Image from "next/image";
import { motion } from "motion/react";

import {assets, infoList} from "../assets/assets"
import {toolsData} from "../assets/assets"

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
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const About=()=>
{
    return(
        <motion.div
            id="about"
            className="w-full px-[12%] py-10 scroll-mt-20 dark:bg-[#0b0d11] dark:text-white"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.25 }}
        >
            <motion.h4 variants={itemVariants} className="text-center mb-2 text-lg font-Ovo text-gray-700 dark:text-gray-300">Introduction</motion.h4>
            <motion.h2 variants={itemVariants} className="text-center text-5xl font-Ovo text-gray-900 dark:text-white">About me</motion.h2>

            <motion.div variants={itemVariants} className="flex w-full flex-col lg:flex-row items-center gap-20 my-20">
                <div className="w-64 sm:w-80 rounded-3xl max-w-none">
                    <Image src={assets.user_image} alt="user" className="rounded-3xl w-full"/>
                </div>
                <div className="flex-1">

                    <p className="mb-10 max-w-2xl font-Ovo text-gray-700 dark:text-gray-300">I am an experienced frontend developer with a passion for creating beautiful and functional user interfaces. With a strong background in web development and a keen eye for detail, 
                        I am able to bring my ideas to life and create engaging and interactive experiences for users.
                        I am a quick learner and a team player, and I am always looking for new challenges to take on.
                        </p>
                        <motion.ul variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
                            {infoList.map(({icon,iconDark,title,description},index)=>(
                                <motion.li variants={itemVariants} className="border-[0.5px] border-gray-400 dark:border-white/20 rounded-xl p-6 cursor-pointer hover:bg-[#fcf4ff] dark:hover:bg-white/5 hover:-translate-y-1 transition-all duration-500 shadow-sm hover:shadow-lg dark:shadow-black/40 dark:hover:shadow-xl dark:hover:shadow-amber-500/20" key={index}>
                                    <Image src={icon} alt="icon" className="w-7 mt-3 dark:hidden"/>
                                    <Image src={iconDark} alt="icon" className="w-7 mt-3 hidden dark:block"/>
                                    <h3 className=" my-4 font-semibold text-gray-700 dark:text-gray-100 font-Ovo">{title}</h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm font-Ovo">{description}</p>
                                </motion.li>
                            ))}
                        </motion.ul>
                        <motion.h4 variants={itemVariants} className="my-6 text-gray-700 dark:text-gray-200 font-Ovo">Tools I Use</motion.h4>
                        <motion.ul variants={itemVariants} className="flex items-center gap-3 sm:gap-5">
                            {toolsData.map((tool,index)=>(
                                <motion.li variants={itemVariants} className="flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 dark:border-white/20 rounded-lg cursor-pointer hover:bg-[#fcf4ff] dark:hover:bg-white/5 hover:-translate-y-1 transition-all duration-500"
                                key={index}>
                                    <Image src={tool} alt="tool" className="w-5 sm:w-7 dark:invert"/>
                                </motion.li>
                            ))}
                        </motion.ul>

                </div>
            </motion.div>
        </motion.div>

    )
}
export default About