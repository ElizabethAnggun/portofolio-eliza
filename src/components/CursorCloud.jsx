import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

// Jejak asap: tiap kali kursor bergerak, muncul kepulan kecil yang mengecil & menghilang,
// jadi membentuk jejak yang mengikuti arah gerak kursor lalu hilang dengan cepat.
// Dipasang sekali di App, jadi tampil di semua halaman.
let uid = 0

export default function CursorCloud(){
  const [puffs, setPuffs] = useState([])
  const lastTime = useRef(0)

  useEffect(()=>{
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const move = e => {
      const now = performance.now()
      if (now - lastTime.current < 55) return // batasi jumlah kepulan agar ringan
      lastTime.current = now
      setPuffs(prev => [...prev.slice(-18), {
        id: uid++,
        x: e.clientX,
        y: e.clientY,
        rot: Math.random() * 24 - 12,
        scale: .8 + Math.random() * .5,
      }])
    }
    window.addEventListener('pointermove', move)
    return ()=> window.removeEventListener('pointermove', move)
  }, [])

  const drop = id => setPuffs(prev => prev.filter(p => p.id !== id))

  return <div className="smoke-layer" aria-hidden="true">
    {puffs.map(p => <motion.span key={p.id} className="smoke"
      initial={{ opacity:.62, scale:p.scale, x:p.x, y:p.y, rotate:p.rot }}
      animate={{ opacity:0, scale:p.scale * 2, y:p.y - 30, rotate:p.rot * 1.6 }}
      transition={{ duration:.85, ease:'easeOut' }}
      onAnimationComplete={()=>drop(p.id)}>
      <svg viewBox="0 0 64 44" aria-hidden="true">
        <g fill="currentColor">
          <circle cx="20" cy="28" r="14"/>
          <circle cx="38" cy="20" r="18"/>
          <circle cx="50" cy="30" r="12"/>
          <rect x="14" y="26" width="40" height="16" rx="8"/>
        </g>
      </svg>
    </motion.span>)}
  </div>
}
