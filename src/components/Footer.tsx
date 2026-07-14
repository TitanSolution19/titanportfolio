'use client'
import { Linkedin, Mail, Zap } from 'lucide-react'
export default function Footer() {
  return (
    <footer className="border-t border-border py-8" style={{ background:'#0D1117' }}>
      <div className="max-w-5xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center"><Zap size={13} className="text-bg" fill="currentColor"/></div>
          <div>
            <p className="font-display font-semibold text-sm text-ink">Tristan H. Ranera</p>
            <p className="font-mono text-[10px] text-muted">© {new Date().getFullYear()} · AI Automation Specialist</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {[{href:'https://linkedin.com',icon:Linkedin,l:'LinkedIn'},{href:'mailto:tristanranera1928@gmail.com',icon:Mail,l:'Email'}].map(({href,icon:Icon,l})=>(
            <a key={l} href={href} aria-label={l} className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-inksoft hover:border-accent hover:text-accent transition-colors"><Icon size={13}/></a>
          ))}
        </div>
      </div>
    </footer>
  )
}
