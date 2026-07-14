'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
const ease = [0.16,1,0.3,1] as const
const CARDS = [
  { emoji:'⚡', title:'Automation & CRM',  color:'#F5793B', desc:'Workflows that run 24/7 without you.',         items:['GoHighLevel','Zapier','n8n','ActiveCampaign','ClickFunnels','LeadConnector'] },
  { emoji:'🌐', title:'Web & SEO',         color:'#58A6FF', desc:'WordPress builds and SEO coordination.',       items:['WordPress','Elementor','Google Analytics','Google Tag Manager','SEO'] },
  { emoji:'🤖', title:'AI & Content',      color:'#BC8CFF', desc:'Claude, Gemini, and creative tools.',         items:['Claude AI','Gemini AI','Canva','Adobe Photoshop','PowerDirector'] },
  { emoji:'📋', title:'Project & Ops',     color:'#3FB950', desc:'Projects on track across teams.',             items:['ClickUp','Trello','Slack','Roundcube','ZeroBounce','AddEvent'] },
  { emoji:'◈',  title:'Diagramming',       color:'#D29922', desc:'Map workflows before building them.',         items:['Lucidchart','Draw.io'] },
]
const PROF:Record<string,number>={GoHighLevel:92,Zapier:88,'n8n':85,ActiveCampaign:87,ClickFunnels:78,LeadConnector:75,WordPress:90,Elementor:88,'Google Analytics':80,'Google Tag Manager':75,SEO:82,'Claude AI':90,'Gemini AI':82,Canva:88,'Adobe Photoshop':72,PowerDirector:68,ClickUp:90,Trello:88,Slack:85,Roundcube:78,ZeroBounce:70,AddEvent:65,Lucidchart:80,'Draw.io':82}
const TOOLS=['GoHighLevel','n8n','Zapier','ActiveCampaign','WordPress','ClickFunnels','Claude AI','Gemini AI','Google Analytics','Elementor','ClickUp','Trello','Lucidchart','Draw.io','Canva','ZeroBounce']

function Strip({ rev=false }:{ rev?:boolean }) {
  const all=[...TOOLS,...TOOLS]
  return (
    <div className="overflow-hidden border-y border-border" style={{ background:'#161B22' }}>
      <motion.div className="flex whitespace-nowrap py-2.5"
        animate={{ x:rev?['-50%','0%']:['0%','-50%'] }} transition={{ duration:28,ease:'linear',repeat:Infinity }} style={{ width:'max-content' }}>
        {all.map((t,i)=>(<span key={i} className="inline-flex items-center gap-3 px-5"><span className="font-mono text-[11px] uppercase tracking-widest text-inksoft">{t}</span><span className="w-1 h-1 rounded-full bg-accent/40 flex-shrink-0"/></span>))}
      </motion.div>
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState<string|null>(null)
  return (
    <section id="skills" className="pt-20 border-t border-border" style={{ background:'#161B22' }}>
      <div className="max-w-5xl mx-auto px-6 md:px-8 pb-12">
        <motion.div className="mb-12" initial={{ opacity:0,y:12 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.5,ease }}>
          <p className="font-mono text-xs uppercase tracking-widest mb-3 text-accent">Skills & Expertise</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-ink">From automation to creative.</h2>
          <p className="font-body text-base mt-3 max-w-lg text-inksoft">Click any category to see proficiency scores.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CARDS.map((card,i)=>{
            const isActive=active===card.title
            return (
              <motion.div key={card.title} initial={{ opacity:0,y:16 }} whileInView={{ opacity:1,y:0 }}
                viewport={{ once:true,margin:'-40px' }} transition={{ delay:i*0.07,ease }}
                onClick={()=>setActive(isActive?null:card.title)}
                data-cursor={isActive?'Close':'Open'}
                className="p-5 rounded-2xl border cursor-pointer transition-all duration-200"
                style={{ background:isActive?`${card.color}0C`:'#0D1117', borderColor:isActive?`${card.color}55`:'#30363D', boxShadow:isActive?`0 0 24px ${card.color}18`:'none' }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background:`${card.color}20`,border:`1px solid ${card.color}35` }}>{card.emoji}</div>
                  <h3 className="font-display font-semibold text-sm text-ink flex-1">{card.title}</h3>
                  <motion.div animate={{ rotate:isActive?45:0 }} transition={{ duration:0.2 }}
                    className="w-5 h-5 rounded-full border border-border flex items-center justify-center text-muted text-xs flex-shrink-0">+</motion.div>
                </div>
                <p className="font-body text-xs leading-relaxed mb-3 text-muted">{card.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {card.items.slice(0,4).map(item=>(<span key={item} className="font-mono text-[10px] px-2 py-0.5 rounded-full" style={{ border:`1px solid ${card.color}30`,color:card.color,background:`${card.color}10` }}>{item}</span>))}
                  {card.items.length>4&&<span className="font-mono text-[10px] text-muted">+{card.items.length-4}</span>}
                </div>
                {isActive&&(
                  <motion.div initial={{ opacity:0,height:0 }} animate={{ opacity:1,height:'auto' }} className="mt-3 pt-3 border-t border-border space-y-2 overflow-hidden">
                    {card.items.map(item=>(<div key={item} className="flex items-center gap-2"><span className="font-mono text-[9px] text-muted w-24 flex-shrink-0 truncate">{item}</span><div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,0.06)' }}><motion.div className="h-full rounded-full" initial={{ width:0 }} animate={{ width:`${PROF[item]??70}%` }} transition={{ duration:0.6,ease }} style={{ background:card.color }}/></div><span className="font-mono text-[9px] w-6 text-right" style={{ color:card.color }}>{PROF[item]??70}%</span></div>))}
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
      <Strip/><Strip rev/>
    </section>
  )
}
