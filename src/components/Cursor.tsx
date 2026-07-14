'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([])
  const rippleId = useRef(0)

  /* Spring-lagged ring */
  const rx = useMotionValue(-400); const ry = useMotionValue(-400)
  const sx = useSpring(rx, { stiffness: 520, damping: 36, mass: 0.18 })
  const sy = useSpring(ry, { stiffness: 520, damping: 36, mass: 0.18 })

  /* Instant dot */
  const dx = useMotionValue(-400); const dy = useMotionValue(-400)

  useEffect(() => {
    /* Only run on real pointer devices */
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(pointer: fine)').matches) return

    /* Add class to <html> so CSS hides native cursor everywhere */
    document.documentElement.classList.add('cursor-active')

    const move = (e: MouseEvent) => {
      rx.set(e.clientX); ry.set(e.clientY)
      dx.set(e.clientX); dy.set(e.clientY)
      const hit = (e.target as HTMLElement).closest(
        'a,button,[role="button"],input,textarea,select,label,.cursor-pointer,[data-cursor]'
      )
      setHovered(!!hit)
    }

    const dn = () => setClicked(true)
    const up = () => setClicked(false)

    const click = (e: MouseEvent) => {
      rippleId.current += 1
      const id = rippleId.current
      setRipples(p => [...p.slice(-4), { id, x: e.clientX, y: e.clientY }])
      setTimeout(() => setRipples(p => p.filter(r => r.id !== id)), 700)
    }

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mousedown', dn)
    window.addEventListener('mouseup',   up)
    window.addEventListener('click',     click)

    return () => {
      document.documentElement.classList.remove('cursor-active')
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', dn)
      window.removeEventListener('mouseup',   up)
      window.removeEventListener('click',     click)
    }
  }, [rx, ry, dx, dy])

  /* Always render — starts off-screen at -400,-400 */
  return (
    <>
      {/* Outer ring — spring lag */}
      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0,
          x: sx, y: sy,
          translateX: '-50%', translateY: '-50%',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 2147483647,
          border: '1.5px solid #F5793B',
          willChange: 'transform',
        }}
        animate={{
          width:      clicked ? 16 : hovered ? 46 : 30,
          height:     clicked ? 16 : hovered ? 46 : 30,
          background: hovered && !clicked ? 'rgba(245,121,59,0.1)' : 'transparent',
          scale:      clicked ? 0.75 : 1,
        }}
        transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Inner dot — exact */}
      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0,
          x: dx, y: dy,
          translateX: '-50%', translateY: '-50%',
          background: '#F5793B',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 2147483647,
          willChange: 'transform',
        }}
        animate={{
          width:  clicked ? 3 : hovered ? 7 : 5,
          height: clicked ? 3 : hovered ? 7 : 5,
          scale:  clicked ? 0.5 : 1,
        }}
        transition={{ duration: 0.08 }}
      />

      {/* Click ripples */}
      <AnimatePresence>
        {ripples.map(r => (
          <motion.div key={r.id}
            initial={{ width: 0, height: 0, opacity: 0.75 }}
            animate={{ width: 88, height: 88, opacity: 0 }}
            exit={{}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              position: 'fixed', top: r.y, left: r.x,
              translateX: '-50%', translateY: '-50%',
              border: '1.5px solid #F5793B',
              borderRadius: '50%',
              pointerEvents: 'none',
              zIndex: 2147483646,
            }}
          />
        ))}
      </AnimatePresence>
    </>
  )
}
