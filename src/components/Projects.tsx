'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { projects, type Project } from '@/data/profile'

const ease = [0.16, 1, 0.3, 1] as const

function groupBy<T>(arr: T[], key: keyof T) {
  return arr.reduce((acc, item) => {
    const k = String(item[key]);
    (acc[k] ??= []).push(item)
    return acc
  }, {} as Record<string, T[]>)
}

/* ── Project Card ── */
function ProjectCard({ p, onClick }: { p: Project; onClick: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}
      className="group cursor-pointer rounded-xl overflow-hidden border border-border transition-all duration-200 hover:border-accent/50"
      style={{ background: '#161B22' }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '16/9', background: '#0D1117' }}>
        <Image
          src={p.image || '/projects/project-crm.jpg'}
          alt={p.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          sizes="(max-width:768px) 100vw, 380px"
          onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
        />
        {/* Orange top line on hover */}
        <div className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: 'linear-gradient(90deg,#F5793B,transparent)' }} />
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(13,17,23,0.9)', color: '#F5793B', border: '1px solid rgba(245,121,59,0.3)' }}>
            {p.category}
          </span>
        </div>
        {/* Click hint overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: 'rgba(13,17,23,0.3)' }}>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-accent/40"
            style={{ background: 'rgba(13,17,23,0.85)' }}>
            <span className="font-mono text-[11px] text-accent">Click to view</span>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-display font-semibold text-sm mb-1.5 group-hover:text-accent transition-colors"
          style={{ color: '#E6EDF3' }}>
          {p.title}
        </h3>
        <p className="font-body text-xs leading-relaxed line-clamp-2 mb-3" style={{ color: '#8B949E' }}>
          {p.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {p.tools.slice(0, 3).map(t => (
            <span key={t} className="font-mono text-[9px] px-2 py-0.5 rounded-full border"
              style={{ borderColor: '#30363D', color: '#8B949E' }}>
              {t}
            </span>
          ))}
          {p.tools.length > 3 && (
            <span className="font-mono text-[9px] text-muted">+{p.tools.length - 3}</span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

/* ── Modal ── */
function ProjectModal({ p, onClose }: { p: Project | null; onClose: () => void }) {
  // Close on Escape key
  useEffect(() => {
    if (!p) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [p, onClose])

  return (
    <AnimatePresence>
      {p && (
        <div className="fixed inset-0" style={{ zIndex: 10000 }}>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
            style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
            onClick={onClose}
          />

          {/* Modal panel */}
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-2xl border border-border overflow-hidden overflow-y-auto"
              style={{ background: '#161B22', maxHeight: '88vh', boxShadow: '0 0 0 1px rgba(245,121,59,0.1), 0 32px 80px rgba(0,0,0,0.7)' }}
            >
              {/* Orange accent line */}
              <div style={{ height: 2, background: 'linear-gradient(90deg,#F5793B,#BC8CFF,transparent)' }} />

              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full inline-block mb-2"
                      style={{ color: '#F5793B', border: '1px solid rgba(245,121,59,0.3)', background: 'rgba(245,121,59,0.08)' }}>
                      {p.category}
                    </span>
                    <h2 className="font-display font-bold text-xl" style={{ color: '#E6EDF3' }}>{p.title}</h2>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-full border border-border flex items-center justify-center flex-shrink-0 hover:border-accent transition-colors"
                    style={{ color: '#8B949E', background: '#0D1117' }}
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Image */}
                {p.image && (
                  <div className="relative rounded-xl overflow-hidden border border-border mb-5"
                    style={{ aspectRatio: '16/9', background: '#0D1117' }}>
                    <Image src={p.image} alt={p.title} fill className="object-cover"
                      onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
                  </div>
                )}

                {/* Description */}
                <p className="font-body text-sm leading-relaxed mb-5" style={{ color: '#8B949E' }}>
                  {p.description}
                </p>

                {/* Outcome */}
                {p.outcome && (
                  <div className="p-4 rounded-xl border mb-5"
                    style={{ background: 'rgba(245,121,59,0.06)', borderColor: 'rgba(245,121,59,0.2)' }}>
                    <p className="font-mono text-[10px] uppercase tracking-widest mb-1.5" style={{ color: '#F5793B' }}>
                      Outcome
                    </p>
                    <p className="font-body text-sm font-semibold" style={{ color: '#E6EDF3' }}>{p.outcome}</p>
                  </div>
                )}

                {/* Tools */}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted mb-2.5">Tools used</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tools.map(t => (
                      <span key={t} className="font-body text-xs px-3 py-1.5 rounded-full border border-border"
                        style={{ color: '#8B949E', background: '#0D1117' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Add screenshot note */}
                <div className="mt-5 pt-5 border-t border-border">
                  <p className="font-mono text-[10px] text-muted">
                    💡 Add a real screenshot: <code className="text-accent">public/projects/{p.image?.split('/').pop()}</code>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}

/* ── Section ── */
export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const grouped = groupBy(projects, 'category')

  return (
    <>
      <section id="projects" className="py-20 border-t border-border" style={{ background: '#0D1117' }}>
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <motion.div className="mb-12"
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, ease }}>
            <p className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: '#F5793B' }}>Case Studies</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl" style={{ color: '#E6EDF3' }}>Automation Projects</h2>
            <p className="font-body text-base mt-3 max-w-lg" style={{ color: '#8B949E' }}>
              Real workflows built and shipped. Click any project to see the full breakdown.
            </p>
          </motion.div>

          {Object.entries(grouped).map(([cat, ps]) => (
            <div key={cat} className="mb-12 last:mb-0">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-xs uppercase tracking-widest" style={{ color: '#F5793B' }}>{cat}</span>
                <span className="font-mono text-xs" style={{ color: '#484F58' }}>· {ps.length} project{ps.length > 1 ? 's' : ''}</span>
                <div className="flex-1 h-px" style={{ background: '#30363D' }} />
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ps.map((p, i) => (
                  <motion.div key={p.title}
                    initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * 0.08, ease }}>
                    <ProjectCard p={p} onClick={() => setSelected(p)} />
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ProjectModal p={selected} onClose={() => setSelected(null)} />
    </>
  )
}
