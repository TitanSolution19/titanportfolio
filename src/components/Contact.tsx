'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Check, Zap, AlertCircle } from 'lucide-react'
import { profile } from '@/data/profile'
const ease=[0.16,1,0.3,1] as const

export default function Contact() {
  const [form,setForm] = useState({ name:'',email:'',phone:'',message:'' })
  const [status,setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name||!form.email||!form.message) return
    setStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/mvzjewrz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      })
      const data = await res.json()
      if (res.ok && !data.error) {
        setStatus('sent')
        setForm({ name:'',email:'',phone:'',message:'' })
      } else {
        setStatus('error')
        setTimeout(()=>setStatus('idle'), 4000)
      }
    } catch {
      setStatus('error')
      setTimeout(()=>setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact" className="py-20 border-t border-border relative overflow-hidden" style={{ background:'#161B22' }}>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none"
        style={{ background:'radial-gradient(ellipse,rgba(245,121,59,0.07),transparent 65%)',filter:'blur(40px)' }}/>
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8">
        <motion.div className="mb-12" initial={{ opacity:0,y:12 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.5,ease }}>
          <p className="font-mono text-xs uppercase tracking-widest mb-3 text-accent">Get In Touch</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-ink">Ready to get your<br/>time back?</h2>
          <p className="font-body text-base mt-3 max-w-md text-inksoft">
            If you're spending hours on tasks that could run on their own, let's talk.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left info */}
          <motion.div initial={{ opacity:0,y:12 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.5,ease }}>
            <div className="space-y-4 mb-8">
              {[{icon:Mail,l:'Email',v:profile.email,h:`mailto:${profile.email}`},{icon:Phone,l:'Phone',v:profile.phone,h:`tel:${profile.phone.replace(/\s/g,'')}`},{icon:MapPin,l:'Location',v:profile.location}].map(({icon:Icon,l,v,h})=>(
                <div key={l} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg border border-border bg-bg flex items-center justify-center flex-shrink-0">
                    <Icon size={14} className="text-accent"/>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-muted uppercase tracking-widest">{l}</p>
                    {h?<a href={h} className="font-body text-sm text-ink hover:text-accent transition-colors">{v}</a>:<p className="font-body text-sm text-ink">{v}</p>}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-5 rounded-xl border border-border" style={{ background:'#0D1117' }}>
              <p className="font-mono text-[10px] text-muted uppercase tracking-widest mb-3">Available for</p>
              {['AI & CRM Automation Builds','GoHighLevel / n8n Projects','Web & SEO Management','Remote & Freelance Roles'].map(item=>(
                <div key={item} className="flex items-center gap-2 mt-2"><Zap size={10} className="text-accent flex-shrink-0"/><span className="font-body text-sm text-inksoft">{item}</span></div>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div initial={{ opacity:0,y:12 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.5,delay:0.1,ease }}>
            {status==='sent' ? (
              <div className="flex flex-col items-center justify-center text-center py-16 h-full">
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4" style={{ background:'rgba(63,185,80,0.12)',border:'1px solid rgba(63,185,80,0.3)' }}>
                  <Check size={24} className="text-green"/>
                </div>
                <p className="font-display font-semibold text-xl text-ink">Message sent!</p>
                <p className="font-body text-sm mt-2 text-inksoft">I'll reply to {form.email || 'you'} within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4" noValidate>
                {[
                  { name:'name',  label:'Full Name', type:'text',  ph:'Your name',       req:true  },
                  { name:'email', label:'Email',      type:'email', ph:'your@email.com',  req:true  },
                  { name:'phone', label:'Phone',      type:'tel',   ph:'+63 9XX XXX XXXX',req:false },
                ].map(f => (
                  <div key={f.name}>
                    <label className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">
                      {f.label}{f.req&&<span className="text-accent ml-0.5">*</span>}
                    </label>
                    <input type={f.type} placeholder={f.ph} required={f.req}
                      value={form[f.name as keyof typeof form]}
                      onChange={e=>setForm(p=>({...p,[f.name]:e.target.value}))}
                      className="w-full px-4 py-3 rounded-lg font-body text-sm text-ink placeholder:text-muted focus:outline-none transition-all"
                      style={{ background:'#0D1117', border:'1px solid #30363D', color:'#E6EDF3' }}
                      onFocus={e=>{e.target.style.borderColor='#F5793B'; e.target.style.boxShadow='0 0 0 3px rgba(245,121,59,0.1)'}}
                      onBlur={e=>{e.target.style.borderColor='#30363D'; e.target.style.boxShadow='none'}}/>
                  </div>
                ))}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-widest text-muted mb-1.5">
                    Message<span className="text-accent ml-0.5">*</span>
                  </label>
                  <textarea rows={5} placeholder="Tell me about your project…" required
                    value={form.message} onChange={e=>setForm(p=>({...p,message:e.target.value}))}
                    className="w-full px-4 py-3 rounded-lg font-body text-sm placeholder:text-muted focus:outline-none resize-none transition-all"
                    style={{ background:'#0D1117', border:'1px solid #30363D', color:'#E6EDF3' }}
                    onFocus={e=>{e.target.style.borderColor='#F5793B'; e.target.style.boxShadow='0 0 0 3px rgba(245,121,59,0.1)'}}
                    onBlur={e=>{e.target.style.borderColor='#30363D'; e.target.style.boxShadow='none'}}/>
                </div>

                {status==='error' && (
                  <div className="flex items-center gap-2 p-3 rounded-lg border border-red-500/30" style={{ background:'rgba(239,68,68,0.08)' }}>
                    <AlertCircle size={14} className="text-red-400 flex-shrink-0"/>
                    <p className="font-body text-xs text-red-400">Something went wrong. Please try again or email directly.</p>
                  </div>
                )}

                <button type="submit" disabled={status==='sending'}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg font-body text-sm font-bold disabled:opacity-60 transition-all"
                  style={{ background:'#F5793B', color:'#0D1117', boxShadow:'0 0 24px rgba(245,121,59,0.25)' }}>
                  {status==='sending'
                    ? <><span className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor:'rgba(13,17,23,0.3)',borderTopColor:'#0D1117' }}/> Sending…</>
                    : <><Send size={14}/> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
