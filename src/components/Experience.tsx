'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Zap, Globe, Youtube, Phone } from 'lucide-react'
import { experience } from '@/data/profile'
const ease=[0.16,1,0.3,1] as const
const ICONS=[Zap,Globe,Youtube,Phone], COLORS=['#F5793B','#58A6FF','#EF4444','#3FB950']
export default function Experience() {
  const [open,setOpen]=useState<number|null>(0)
  return (
    <section id="work" className="py-20 border-t border-border" style={{ background:'#161B22' }}>
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <motion.div className="mb-12" initial={{ opacity:0,y:12 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.5,ease }}>
          <p className="font-mono text-xs uppercase tracking-widest mb-3 text-accent">Work History</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-ink">Experience</h2>
        </motion.div>
        <div className="relative">
          <div className="absolute left-[88px] top-3 bottom-3 w-px hidden md:block border-border" style={{ background:'#30363D' }}/>
          <div className="space-y-3">
            {experience.map((exp,i)=>{const Icon=ICONS[i]??Zap,color=COLORS[i]??'#F5793B',isOpen=open===i;return(
              <motion.div key={exp.title} initial={{ opacity:0,y:12 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ delay:i*0.09,ease }}
                className="grid md:grid-cols-[88px_1fr] gap-0 md:gap-6">
                <div className="hidden md:flex flex-col items-end pt-3.5 pr-5 relative">
                  <span className="font-mono text-[10px] text-accent">{exp.period.split('–')[0].trim()}</span>
                  <div className="absolute right-0 top-3.5 w-2 h-2 rounded-full border-2 translate-x-[5px]" style={{ borderColor:isOpen?color:'#30363D',background:'#161B22' }}/>
                </div>
                <div className="rounded-xl border overflow-hidden" style={{ borderColor:isOpen?`${color}50`:'#30363D',background:'#0D1117' }}>
                  <button onClick={()=>setOpen(isOpen?null:i)} className="w-full flex items-center justify-between p-4 text-left" style={{ background:isOpen?`${color}08`:'transparent' }}>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background:`${color}20`,border:`1px solid ${color}35` }}>
                        <Icon size={14} style={{ color }}/>
                      </div>
                      <div>
                        <p className="font-display font-semibold text-sm text-ink">{exp.title}</p>
                        <p className="font-mono text-[11px] text-inksoft mt-0.5">{exp.company} · {exp.period}</p>
                      </div>
                    </div>
                    <motion.div animate={{ rotate:isOpen?180:0 }} transition={{ duration:0.22 }}><ChevronDown size={16} className="text-muted ml-3 flex-shrink-0"/></motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen&&<motion.div initial={{ height:0,opacity:0 }} animate={{ height:'auto',opacity:1 }} exit={{ height:0,opacity:0 }} transition={{ duration:0.26,ease }}>
                      <div className="px-4 pb-4" style={{ paddingLeft:56 }}>
                        <ul className="space-y-1.5">{exp.bullets.map((b,bi)=>(
                          <motion.li key={bi} initial={{ opacity:0,x:-6 }} animate={{ opacity:1,x:0 }} transition={{ delay:bi*0.04 }} className="flex items-start gap-2 text-sm text-inksoft">
                            <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ background:color }}/>{b}
                          </motion.li>
                        ))}</ul>
                      </div>
                    </motion.div>}
                  </AnimatePresence>
                </div>
              </motion.div>
            )})}
          </div>
        </div>
      </div>
    </section>
  )
}
