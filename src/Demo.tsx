import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion';


function Demo() {

  // Used for animating parent component
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
          // Timing between each card
          staggerChildren: 0.3, 
        },
    },
    };

  // Used to animate children component
  const item: Variants = {
    hidden: { opacity: 0, scale: 0.6 },
    show: { 
      opacity: 1,
      scale: 1, 
      transition: { 
        duration: 1.4,
        type: "spring", 
        stiffness: 120, 
        damping: 16 
      }
    },
  };

  return (
    <div id='demo' className='bg-gray-200 pt-[75px] pb-[100px] justify-center items-center flex flex-col'>

        <div className='text-center px-4'>
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.4 }}
          >
            <p className='mt-[20px] font-bold text-3xl'>This app has been retired</p>
          </motion.div>
            <p className='mb-[20px] mt-[6px] text-xl'>The live demo is no longer available.</p>
        </div>

        <motion.div
          className='bg-white shadow-2xl shadow-black/30 rounded-3xl py-8 px-6 w-[90%] md:w-[60%] flex flex-col items-center text-center gap-4'
          variants={container}
          initial='hidden'
          whileInView='show'
          viewport={{ once: true, amount: 0.4 }}
        >
            <motion.p variants={item} className='text-lg'>
              The blog platform now lives on the web as <span className='font-bold'>NodePoint</span>.
            </motion.p>
            <motion.div variants={item}>
              <a href='https://rf-nodepoint.vercel.app/' target='_blank' rel='noopener noreferrer'
                className='inline-block bg-[#2F4858] text-white font-semibold rounded-full px-5 py-2 hover:scale-[1.05] ease-in transition-[0.6s]'>
                Visit NodePoint
              </a>
            </motion.div>
        </motion.div>
        
        <p className='mt-[48px] font-bold text-3xl mb-[10px]'>FAQ</p>
        <Accordion
          type="single"
          collapsible
          className="w-[90%] md:w-[60%] bg-white shadow-2xl shadow-black/30 p-2 rounded-2xl cursor-pointer"
        >
          <AccordionItem value="item-0" className='ml-4'>
            <AccordionTrigger className='mr-4 cursor-pointer'>Can I still try the app?</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p className='ml-3'>
                No. The app has been retired and its demo is no longer available. The screenshots on this page show how it looked.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-1" className='ml-4'>
            <AccordionTrigger className='mr-4 cursor-pointer'>How was it different from the blog website?</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p className='ml-3'>
                The app was designed for phones. Every page, button and interaction was built for smaller screens, while sharing the same accounts and posts as the website.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className='ml-4'>
            <AccordionTrigger className='mr-4 cursor-pointer'>Where can I post now?</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p className='ml-3'>
                NodePoint, the rebuilt version of the blog website. It is a separate rebuild, so create a new account there to start posting.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
    </div>
  )
}

export default Demo
