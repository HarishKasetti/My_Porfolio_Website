import React, { useEffect, useRef,useState }  from 'react'
import Image from 'next/image'
import { assets } from '../assets/assets'
import { Ovo } from 'next/font/google';
import { motion } from 'motion/react';

// Define Ovo font
const ovo = Ovo({ 
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

const Navbar = () => {
  const [isScroll, setIsScroll] = useState(false);
  const [theme, setTheme] = useState('light');
  const sideMenuRef = useRef();
  const openMenu=()=>{
    sideMenuRef.current.style.transform=`translateX(-16rem)`
  }
  const closeMenu=()=>{
    sideMenuRef.current.style.transform=`translateX(16rem)`;
  }
  useEffect(()=>{
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        setIsScroll(true);
      } else {
        setIsScroll(false);
      }
    });
  },[])
  useEffect(() => {
    const storedTheme = typeof window !== 'undefined' ? localStorage.getItem('theme') : null;
    if (storedTheme) {
      setTheme(storedTheme);
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);
  return (
    <>
    <motion.div
      className='fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%]'
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <Image src={assets.header_bg_color} alt="header" className="w-full h-16"/>
    </motion.div>
      <motion.nav
        className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex justify-between items-center z-50 ${isScroll ? 'bg-white shadow-sm dark:bg-[#0f1115] dark:shadow-black/40' : ''}`}
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <a href="#top">
            <Image src={theme === 'dark' ? assets.logo_dark : assets.logo} alt="logo" className="w-28 cursor-pointer mr-14"/>
        </a>
        <ul className={`hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 bg-white shadow-sm bg-opacity-50 ${isScroll ? 'bg-white shadow-none dark:bg-[#0f1115]' : ''} dark:bg-[#0f1115]/70 dark:shadow-black/30`}>
            <li className={ovo.className}><a href="#top" className="text-black-800 dark:text-black-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Home</a></li> 
            <li className={ovo.className}><a href="#about" className="text-black-800 dark:text-black-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">About me</a></li> 
            <li className={ovo.className}><a href="#services" className="text-black-800 dark:text-black-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Services</a></li> 
            <li className={ovo.className}><a href="#work" className="text-black-800 dark:text-black-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">My Work</a></li> 
            <li className={ovo.className}><a href="#contact" className="text-black-800 dark:text-black-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Contact me</a></li> 
        </ul>
        <div className='flex items-center gap-4'>
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              <Image src={theme === 'dark' ? assets.sun_icon : assets.moon_icon} alt="theme toggle" className="w-6 cursor-pointer"/>
            </button>
            <a href="#contact" className={`hidden lg:flex items-center gap-3 px-10 py-2.5 border border-black-800 dark:border-white/30 rounded-full ml-4 ${ovo.className} text-black-800 dark:text-white hover:bg-black-50 dark:hover:bg-white/10 transition-colors`}>
              Contact <Image src={theme === 'dark' ? assets.arrow_icon_dark : assets.arrow_icon} alt="arrow" className="w-3"/>
            </a>
            <button className='block md:hidden ml-3' onClick={openMenu}>
              <Image src={theme === 'dark' ? assets.menu_white : assets.menu_black} alt="menu" className="w-6"/>
            </button>
        </div> 
        {/*---mobile menu---*/}
        <ul ref={sideMenuRef} className='flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 dark:bg-[#0f1115] transition duration-500'>
          <div className='absolute right-6 top-6' onClick={closeMenu}>
            <Image src={theme === 'dark' ? assets.close_white : assets.close_black} alt='' className='w-5 cursor-pointer'/>
          </div>
            <li className={ovo.className} onClick={closeMenu}><a href="#top" className="text-black-800 dark:text-black-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Home</a></li> 
            <li className={ovo.className} onClick={closeMenu}><a href="#about" className="text-black-800 dark:text-black-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">About me</a></li> 
            <li className={ovo.className} onClick={closeMenu}><a href="#services" className="text-black-800 dark:text-black-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Services</a></li> 
            <li className={ovo.className} onClick={closeMenu}><a href="#work" className="text-black-800 dark:text-black-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">My Work</a></li> 
            <li className={ovo.className} onClick={closeMenu}><a href="#contact" className="text-black-800 dark:text-black-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Contact me</a></li> 
        </ul>
      </motion.nav>
    </>
  )
}

export default Navbar