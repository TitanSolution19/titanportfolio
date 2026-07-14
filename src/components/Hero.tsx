'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Zap, Brain, TrendingUp, Activity, CheckCircle2, MapPin } from 'lucide-react'

const ease = [0.16, 1, 0.3, 1] as const

const ROLES = ['AI Automation Specialist','CRM Systems Builder','Workflow Architect','Web & SEO Manager']
function RoleCycler() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(n => (n+1)%ROLES.length), 2600); return () => clearInterval(t) }, [])
  return (
    <div className="h-5 overflow-hidden relative mb-5">
      <AnimatePresence mode="popLayout">
        <motion.span key={i}
          initial={{ y:18, opacity:0 }} animate={{ y:0, opacity:1 }} exit={{ y:-18, opacity:0 }}
          transition={{ duration:0.28, ease }}
          className="absolute font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {ROLES[i]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

function LiveCount() {
  const [n, setN] = useState(14871)
  useEffect(() => { const id = setInterval(() => setN(c => c+1), 3800); return () => clearInterval(id) }, [])
  return <motion.span key={n} initial={{ opacity:0.5, y:-3 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.2 }}>{n.toLocaleString()}</motion.span>
}

const BARS = [
  { l:'GoHighLevel', v:92, c:'#F5793B' },
  { l:'n8n',         v:85, c:'#BC8CFF' },
  { l:'Zapier',      v:88, c:'#58A6FF' },
  { l:'ActiveCamp',  v:80, c:'#3FB950' },
]

const PIPELINE = [
  { label:'Lead',  color:'#58A6FF' },
  { label:'CRM',   color:'#F5793B' },
  { label:'Email', color:'#BC8CFF' },
  { label:'Score', color:'#3FB950' },
  { label:'✓ Won', color:'#F5793B' },
]

const TOOLS = ['GoHighLevel','n8n','Zapier','ActiveCampaign','Claude AI','WordPress','ClickFunnels','Gemini AI','Elementor','ClickUp']

export default function Hero() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background:'#0D1117' }}>
      {/* Ticker */}
      <div className="overflow-hidden border-b border-border" style={{ background:'#161B22', paddingTop:64 }}>
        <motion.div className="flex whitespace-nowrap py-2"
          animate={{ x:['0%','-50%'] }} transition={{ duration:24, ease:'linear', repeat:Infinity }}
          style={{ width:'max-content' }}>
          {[...TOOLS,...TOOLS].map((t,i) => (
            <span key={i} className="inline-flex items-center gap-3 px-5">
              <span className="font-mono text-[10px] uppercase tracking-widest text-inksoft">{t}</span>
              <span className="w-1 h-1 rounded-full flex-shrink-0 bg-accent/50"/>
            </span>
          ))}
        </motion.div>
      </div>

      <section id="top" className="flex-1 flex items-center relative overflow-hidden" style={{ background:'#0D1117' }}>
        {/* Dot grid */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage:'radial-gradient(circle, rgba(48,54,61,0.6) 1px, transparent 1px)',
          backgroundSize:'30px 30px',
        }}/>
        {/* Orange glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none" style={{
          background:'radial-gradient(circle at 75% 10%, rgba(245,121,59,0.08) 0%, transparent 60%)',
        }}/>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-10 pt-10 pb-12">
          <div className="grid md:grid-cols-[1fr_360px] gap-10 lg:gap-16 items-center">

            {/* LEFT */}
            <motion.div initial={{ opacity:0, y:22 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, ease }}>
              <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.05 }}
                className="inline-flex items-center gap-2 mb-7 px-3.5 py-1.5 rounded-full border border-border" style={{ background:'#161B22' }}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-60"/>
                  <span className="relative flex rounded-full h-2 w-2 bg-green"/>
                </span>
                <span className="font-mono text-[11px] text-inksoft">Open to projects · Sorsogon, PH</span>
              </motion.div>

              <RoleCycler/>

              <motion.h1 initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }}
                transition={{ delay:0.1, duration:0.6, ease }}
                className="font-display font-bold leading-[1.0] tracking-tight text-ink mb-5"
                style={{ fontSize:'clamp(2.6rem,5vw,4.6rem)' }}>
                I automate<br/>what others<br/>
                <span className="text-accent">do manually.</span>
              </motion.h1>

              <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.2 }}
                className="font-body text-base leading-relaxed mb-7 text-inksoft" style={{ maxWidth:400 }}>
                Building CRM workflows, automation systems, and web projects that run 24/7 — so your business scales without manual overhead.
              </motion.p>

              <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.25 }} className="space-y-2 mb-8">
                {['GoHighLevel, n8n & Zapier automation','CRM builds & SMS/email workflow systems','WordPress, SEO & web project delivery'].map((pt,i) => (
                  <motion.div key={pt} initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0 }}
                    transition={{ delay:0.28+i*0.07 }} className="flex items-center gap-2.5">
                    <CheckCircle2 size={13} className="text-accent flex-shrink-0"/>
                    <span className="font-body text-sm text-inksoft">{pt}</span>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
                transition={{ delay:0.35 }} className="flex flex-wrap gap-3 mb-10">
                <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-body text-sm font-bold bg-accent text-bg"
                  style={{ boxShadow:'0 0 28px rgba(245,121,59,0.3)' }}>
                  Let's Collaborate <ArrowRight size={14}/>
                </a>
                <a href="#projects" className="inline-flex items-center px-6 py-3 rounded-full border border-border text-ink font-body text-sm hover:border-accent transition-colors">
                  View My Work
                </a>
              </motion.div>

              {/* Stats */}
              <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.44 }}
                className="flex items-center gap-3 pt-7 border-t border-border">
                {[
                  { icon:Zap,        val:'5+',        label:'Platforms', color:'#F5793B' },
                  { icon:TrendingUp, val:<LiveCount/>, label:'Workflows', color:'#3FB950' },
                  { icon:Brain,      val:'10+',        label:'Projects',  color:'#BC8CFF' },
                ].map((s,i) => (
                  <motion.div key={i} initial={{ opacity:0, y:5 }} animate={{ opacity:1, y:0 }}
                    transition={{ delay:0.48+i*0.07 }}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border" style={{ background:'#161B22' }}>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background:`${s.color}20` }}>
                      <s.icon size={12} style={{ color:s.color }}/>
                    </div>
                    <div>
                      <p className="font-display font-bold text-sm leading-none" style={{ color:s.color }}>{s.val}</p>
                      <p className="font-mono text-[9px] uppercase tracking-widest mt-0.5 text-muted">{s.label}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT */}
            <motion.div initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }}
              transition={{ duration:0.65, delay:0.15, ease }} className="flex flex-col gap-4">

              {/* Photo */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden border border-border"
                  style={{ boxShadow:'0 0 0 1px rgba(245,121,59,0.12), 0 20px 60px rgba(0,0,0,0.6)' }}>
                  <div style={{ height:3, background:'linear-gradient(90deg,#F5793B,#BC8CFF,#58A6FF)' }}/>
                  <div className="relative" style={{ aspectRatio:'1/1', background:'#fff' }}>
                    <Image src="/images/tristan.jpg" alt="Tristan H. Ranera"
                      fill className="object-cover" style={{ objectPosition:'center 10%' }}
                      priority sizes="360px"/>
                    <div className="absolute inset-0" style={{
                      background:'linear-gradient(to top, rgba(13,17,23,0.92) 0%, rgba(13,17,23,0.05) 45%, transparent 65%)',
                    }}/>
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                      <div>
                        <p className="font-display font-bold text-sm text-ink">Tristan H. Ranera</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <MapPin size={9} className="text-muted"/><p className="font-mono text-[9px] text-muted">Sorsogon, Philippines</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-border" style={{ background:'rgba(22,27,34,0.9)' }}>
                        <div className="w-1.5 h-1.5 rounded-full bg-green animate-pulse"/><span className="font-mono text-[9px] text-green">available</span>
                      </div>
                    </div>
                  </div>
                </div>
                <motion.div initial={{ opacity:0, scale:0.8 }} animate={{ opacity:1, scale:1 }}
                  transition={{ delay:0.9, type:'spring', stiffness:240 }}
                  className="absolute -bottom-3 -right-3 flex items-center gap-2 px-3 py-2 rounded-xl border border-border"
                  style={{ background:'rgba(22,27,34,0.98)', boxShadow:'0 4px 20px rgba(0,0,0,0.5)' }}>
                  <Brain size={12} className="text-purple"/>
                  <div><p className="font-mono text-[9px] font-bold text-purple">AI-First</p><p className="font-mono text-[8px] text-muted">Claude · Gemini</p></div>
                </motion.div>
              </div>

              {/* Proficiency bars */}
              <div className="rounded-xl border border-border p-4" style={{ background:'#161B22' }}>
                <div className="flex items-center gap-2 mb-3">
                  <Activity size={11} className="text-accent"/>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-inksoft">Platform proficiency</p>
                </div>
                <div className="space-y-2">
                  {BARS.map((b,i) => (
                    <div key={b.l} className="flex items-center gap-2.5">
                      <span className="font-mono text-[9px] text-muted flex-shrink-0" style={{ width:72 }}>{b.l}</span>
                      <div className="flex-1 rounded-full overflow-hidden" style={{ height:4, background:'#30363D' }}>
                        <motion.div className="h-full rounded-full"
                          initial={{ width:0 }} animate={{ width:`${b.v}%` }}
                          transition={{ duration:0.9, delay:0.6+i*0.1, ease }}
                          style={{ background:b.c }}/>
                      </div>
                      <span className="font-mono text-[9px] w-7 text-right flex-shrink-0" style={{ color:b.c }}>{b.v}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pipeline */}
              <div className="rounded-xl border border-border overflow-hidden" style={{ background:'#0D1117' }}>
                <div className="flex items-center justify-between px-3 py-2 border-b border-border" style={{ background:'#161B22' }}>
                  <div className="flex items-center gap-1.5">
                    {['#EF4444','#F59E0B','#22C55E'].map(c=><div key={c} className="w-2 h-2 rounded-full" style={{ background:c }}/>)}
                    <span className="font-mono text-[9px] text-inksoft ml-1.5">pipeline.live</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <motion.div className="w-1.5 h-1.5 rounded-full bg-green" animate={{ opacity:[1,0.3,1] }} transition={{ duration:1.5, repeat:Infinity }}/>
                    <span className="font-mono text-[9px] text-green">running</span>
                  </div>
                </div>
                <div className="flex items-center px-3 py-3 gap-1 overflow-x-auto">
                  {PIPELINE.map((node,i) => (
                    <div key={node.label} className="flex items-center flex-shrink-0">
                      <motion.div initial={{ opacity:0, scale:0.7 }} animate={{ opacity:1, scale:1 }}
                        transition={{ delay:0.5+i*0.1, type:'spring', stiffness:280 }}
                        className="px-2.5 py-1.5 rounded-lg text-center"
                        style={{ background:`${node.color}18`, border:`1px solid ${node.color}40`, minWidth:48 }}>
                        <p className="font-mono text-[9px] font-bold" style={{ color:node.color }}>{node.label}</p>
                      </motion.div>
                      {i < PIPELINE.length-1 && (
                        <div className="relative mx-1 flex-shrink-0" style={{ width:20 }}>
                          <div className="w-full h-px" style={{ background:`${node.color}30` }}/>
                          <motion.div className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
                            style={{ background:node.color }}
                            animate={{ x:[0,16,0] }} transition={{ duration:2, delay:i*0.4, repeat:Infinity, ease:'linear' }}/>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
