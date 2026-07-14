'use client'
import { useEffect, useState } from 'react'
import { Menu, X, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

const links = [
  { href:'#about',    label:'About'      },
  { href:'#skills',   label:'Skills'     },
  { href:'#projects', label:'Projects'   },
  { href:'#work',     label:'Experience' },
  { href:'#certs',    label:'Certs'      },
  { href:'#contact',  label:'Contact'    },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 20)
      const max = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(13,17,23,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : undefined,
        borderBottom: scrolled ? '1px solid #30363D' : 'none',
      }}>
      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 h-[2px]"
        style={{ width:`${progress}%`, background:'linear-gradient(90deg,#F5793B,#BC8CFF)', transition:'width 0.1s' }}/>

      <nav className="max-w-5xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center">
            <Zap size={15} className="text-bg" fill="currentColor"/>
          </div>
          <span className="font-display font-semibold text-sm text-ink">Tristan Ranera</span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="font-mono text-[11px] uppercase tracking-widest text-inksoft hover:text-ink transition-colors duration-150">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full font-body text-sm font-bold bg-accent text-bg"
          style={{ boxShadow:'0 0 16px rgba(245,121,59,0.3)' }}>
          Hire me
        </a>

        <button className="md:hidden text-ink p-1" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </nav>

      {open && (
        <motion.div initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }}
          className="md:hidden border-t border-border px-6 py-5 flex flex-col gap-4"
          style={{ background:'rgba(22,27,34,0.98)' }}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="font-mono text-[11px] uppercase tracking-widest text-inksoft hover:text-ink">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}
            className="font-body text-sm px-4 py-2.5 rounded-full font-bold text-center bg-accent text-bg">
            Hire me
          </a>
        </motion.div>
      )}
    </header>
  )
}
