import React, { useState } from "react";
import {assets} from "../assets/assets";
import Image from "next/image";
import { motion } from "motion/react";

import footerBg from "../assets/public/footer-bg-color.png";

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

const Contact=()=>
{
    const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "2eeae64c-567c-4655-b004-dc9bc25c491d");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
    return(
        <motion.div
          id="contact"
          className="w-full px-[12%] py-10 scroll-mt-20 bg-no-repeat bg-center bg-[length:90%_auto] [background-image:var(--contact-bg)] dark:[background-image:none] dark:bg-[#0b0d11] dark:text-white"
          style={{ "--contact-bg": `url(${footerBg.src})` }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.25 }}
        >
        <motion.h4 variants={itemVariants} className="text-center mb-2 text-lg font-Ovo text-gray-700 dark:text-gray-300">Connect with me</motion.h4>
        <motion.h2 variants={itemVariants} className="text-center text-5xl font-Ovo text-gray-900 dark:text-white">Get in touch</motion.h2>
        <motion.p variants={itemVariants} className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo text-gray-700 dark:text-gray-300'>

            I'd love to hear from you! Please feel free to reach out to me via email.If you have any questions or would like to work together, please don't hesitate to contact me.
        </motion.p>
        <motion.form variants={itemVariants} className="max-w-2xl mx-auto" onSubmit={onSubmit}>

            <div className="grid grid-cols-auto mt-10 mb-8 gap-6">
                <input name="name" type="text" placeholder="Enter your name" required className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 dark:border-white/20 rounded-md bg-white dark:bg-white/5 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"/>
                <input name="email" type="email" placeholder="Enter your email" required className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 dark:border-white/20 rounded-md bg-white dark:bg-white/5 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"/>
            </div>
            <textarea name="message" rows={6} placeholder="Enter your message" required className="w-full p-3 outline-none border-[0.5px] border-gray-400 dark:border-white/20 rounded-md bg-white dark:bg-white/5 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"></textarea>
            <button type='submit' className="w-35 p-3 mt-6 font-Ovo font-semibold text-white bg-black dark:bg-white dark:text-black rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-300 flex items-center justify-center gap-3 mx-auto cursor-pointer">Submit Now
              <Image src={assets.right_arrow_bold} alt="arrow" className="w-4 h-4 dark:hidden" />
              <Image src={assets.right_arrow_bold_dark} alt="arrow" className="w-4 h-4 hidden dark:block" />
            </button>
            <p className="mt-4 text-gray-700 dark:text-gray-300">{result}</p>
        </motion.form>
        </motion.div>

    )
}
export default Contact