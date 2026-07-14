'use client'
import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
const ease = [0.16,1,0.3,1] as const
const PROCESS = [
  { n:'01', title:'Identify the Bottleneck', desc:'Find the exact manual task eating the most time or creating the most errors.' },
  { n:'02', title:'Map the Workflow',        desc:'Document every step, decision point, and data handoff before touching any tool.' },
  { n:'03', title:'Build & Automate',        desc:'Set up the system in GoHighLevel, n8n, or Zapier with proper error handling.' },
  { n:'04', title:'Test & Hand Off',         desc:'Run live tests, document everything, and train your team before stepping back.' },
]
export default function About() {
  return (
    <section id="about" className="py-20 border-t border-border" style={{ background:'#0D1117' }}>
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity:0,y:16 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:'-60px' }} transition={{ duration:0.55,ease }}>
            <p className="font-mono text-xs uppercase tracking-widest mb-4 text-accent">About Me</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl leading-tight mb-6 text-ink">
              A Problem Solver<br/><span className="text-accent">By Instinct.</span>
            </h2>
            <p className="font-body text-base leading-relaxed mb-8 text-inksoft">{profile.about}</p>
            <div className="divide-y divide-border">
              {[{l:'Email',v:profile.email,h:`mailto:${profile.email}`},{l:'Phone',v:profile.phone,h:`tel:${profile.phone.replace(/\s/g,'')}`},{l:'Location',v:profile.location}].map(({l,v,h})=>(
                <div key={l} className="flex gap-4 py-3">
                  <span className="font-mono text-[10px] text-muted uppercase tracking-widest w-16 pt-0.5 flex-shrink-0">{l}</span>
                  {h?<a href={h} className="font-body text-sm text-ink hover:text-accent transition-colors">{v}</a>:<span className="font-body text-sm text-ink">{v}</span>}
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity:0,y:16 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.55,delay:0.1,ease }}>
            <p className="font-mono text-[10px] uppercase tracking-widest mb-6 text-muted">My approach to every automation</p>
            <div className="space-y-3">
              {PROCESS.map((p,i) => (
                <motion.div key={p.n} initial={{ opacity:0,x:12 }} whileInView={{ opacity:1,x:0 }} viewport={{ once:true }} transition={{ delay:i*0.09,ease }}
                  className="flex gap-4 p-4 rounded-xl border border-border hover:border-accent/40 transition-colors group" style={{ background:'#161B22' }}>
                  <span className="font-display font-bold text-xl flex-shrink-0 group-hover:text-accent transition-colors" style={{ color:'rgba(245,121,59,0.3)' }}>{p.n}</span>
                  <div>
                    <p className="font-display font-semibold text-sm mb-1 text-ink group-hover:text-accent transition-colors">{p.title}</p>
                    <p className="font-body text-xs leading-relaxed text-inksoft">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
