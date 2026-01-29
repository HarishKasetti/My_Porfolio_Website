import Image from 'next/image'
import {assets} from '@/assets/assets'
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
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const Header=()=>{
    return(
        <section className='w-full dark:bg-[#0b0d11]'>
            <motion.div
                className='w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4 dark:text-white'
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.35 }}
            >

                <motion.div variants={itemVariants}>
                    <Image src={assets.profile_img} alt="" className='rounded-full w-32'/>
                </motion.div>
                <motion.h3
                    variants={itemVariants}
                    className='flex item-end gap-2 text-xl md:text-2xl mb-3 font-Ovo text-gray-800 dark:text-gray-200'
                >Hi! I'm William Mark <Image src={assets.hand_icon} alt="" className='rounded-full w-6'/></motion.h3>
                <motion.h1
                    variants={itemVariants}
                    className='text-3xl sm:text-6xl lg:text-[66px] font-Ovo text-gray-900 dark:text-white'
                >front end web developer based in London.</motion.h1>
                <motion.p
                    variants={itemVariants}
                    className='max-w-2xl mx-auto font-Ovo text-gray-700 dark:text-gray-300'
                >
                        I am frontend developer from California,USA with 10 years of experience in multiple companies like Microsoft,Tesla and Apple.
                </motion.p>
                <motion.div variants={itemVariants} className='flex flex-col sm:flex-row items-center gap-4 mt-4'>
                        <a href="#contact" className='px-10 py-3 border border-white rounded-full bg-black text-white flex items-center gap-2 dark:border-white/30 dark:bg-white dark:text-black'>
                        Contact me <Image src={assets.right_arrow_white} alt="" className='rounded-full w-4 dark:invert'/></a>
                        <a href="/sample-resume.pdf" download className='px-10 py-3 border rounded-full border-gray-500 dark:border-white/30 flex items-center gap-2 text-gray-800 dark:text-gray-200'>
                        my resume<Image src={assets.download_icon} alt="" className='rounded-full w-4 dark:invert'/></a>
                </motion.div>

            </motion.div>
        </section>

    )
}
export default Header