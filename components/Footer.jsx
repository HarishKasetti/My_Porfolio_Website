import React from 'react'
import Image from 'next/image'
import {assets} from '../assets/assets'
const Footer=()=>
{
    return(
        <div className='mt-20 dark:bg-[#0b0d11] dark:text-white'>
            <div className='text-center'>
                <Image src={assets.logo_dark} alt="user" className="mx-auto mb-2 w-36 hidden dark:block"/>
                <Image src={assets.logo} alt="user" className="mx-auto mb-2 w-36 dark:hidden"/>
                <div className='w-max flex items-center gap-2 mx-auto text-gray-700 dark:text-gray-300'>
                    <Image src={assets.mail_icon} alt="" className="w-6 dark:hidden"/>
                    <Image src={assets.mail_icon_dark} alt="" className="w-6 hidden dark:block"/>
                    kasettiharish02@gmail.com
                </div>
            </div>
            <hr className='border-gray-400 dark:border-white/20 mx-[10%]'/>
            <div className='text-center sm:flex items-center justify-between border-top border-gray-400 dark:border-white/20 mx-[10%] py-6 my-12 text-gray-700 dark:text-gray-300'>
                <p>copyright 2025. All rights reserved.</p>
                <ul className='flex items-center gap-10 justify-center mt-4 sm:mt-0'>
                    <li>
                        <a target="_blank" href="" className='hover:text-amber-500 transition-colors'>Github</a>
                    </li>
                    <li>
                        <a target="_blank" href="" className='hover:text-amber-500 transition-colors'>Linkedin</a>
                    </li>
                    <li>
                        <a target="_blank" href="" className='hover:text-amber-500 transition-colors'>Twitter</a>
                    </li>
                </ul>
            </div>
        </div>
    )
}
export default Footer