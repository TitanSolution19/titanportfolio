'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
export default function BackToTop() {
  const [v,setV]=useState(false)
  useEffect(()=>{ const fn=()=>setV(window.scrollY>600); window.addEventListener('scroll',fn,{passive:true}); return()=>window.removeEventListener('scroll',fn) },[])
  return (
    <AnimatePresence>
      {v&&<motion.a href="#top" aria-label="Back to top"
        initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}}
        className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full bg-accent flex items-center justify-center text-bg"
        style={{boxShadow:'0 0 20px rgba(245,121,59,0.4)'}}>
        <ArrowUp size={16}/>
      </motion.a>}
    </AnimatePresence>
  )
}
