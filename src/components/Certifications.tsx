'use client'
import { motion } from 'framer-motion'
import { Award, GraduationCap, ShieldCheck } from 'lucide-react'
import { certifications, education, extra } from '@/data/profile'
const ease=[0.16,1,0.3,1] as const
export default function Certifications() {
  return (
    <section id="certs" className="py-20 border-t border-border" style={{ background:'#0D1117' }}>
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <motion.div className="mb-10" initial={{ opacity:0,y:12 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.5,ease }}>
          <p className="font-mono text-xs uppercase tracking-widest mb-2 text-accent">Credentials</p>
          <h2 className="font-display font-bold text-3xl text-ink">Education & Certifications</h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-5">
          <motion.div initial={{ opacity:0,y:14 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.5,ease }}>
            {education.map(edu=>(
              <div key={edu.school} className="p-5 rounded-xl border border-border" style={{ background:'#161B22' }}>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background:'rgba(245,121,59,0.12)',border:'1px solid rgba(245,121,59,0.25)' }}>
                    <GraduationCap size={16} className="text-accent"/>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm text-ink leading-snug">{edu.degree}</p>
                    <p className="font-body text-xs text-inksoft mt-1">{edu.school} · {edu.year}</p>
                  </div>
                </div>
                {extra.map(e=>(<div key={e} className="flex items-center gap-2 pt-3 border-t border-border"><ShieldCheck size={12} className="text-green flex-shrink-0"/><span className="font-mono text-xs text-green">{e}</span></div>))}
              </div>
            ))}
          </motion.div>
          <motion.div initial={{ opacity:0,y:14 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.5,delay:0.08,ease }}>
            <div className="space-y-2">
              {certifications.map((cert,i)=>(
                <motion.div key={cert.title} initial={{ opacity:0,x:10 }} whileInView={{ opacity:1,x:0 }} viewport={{ once:true }} transition={{ delay:0.06+i*0.06,ease }}
                  className="flex items-start justify-between gap-3 p-3.5 rounded-lg border border-border hover:border-accent/30 transition-colors" style={{ background:'#161B22' }}>
                  <div className="flex items-start gap-2.5 min-w-0">
                    <Award size={12} className="text-accent flex-shrink-0 mt-0.5"/>
                    <div><p className="font-body text-xs text-inksoft leading-snug">{cert.title}</p><p className="font-mono text-[10px] text-muted mt-0.5">{cert.issuer}</p></div>
                  </div>
                  <span className="font-mono text-[10px] text-muted flex-shrink-0">{cert.year}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
