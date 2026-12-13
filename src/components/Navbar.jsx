import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navTargets } from '../data/content'
import { useLang } from '../i18n'

function LangToggle(){
  const { lang, setLang } = useLang()
  return <div className="lang" role="group" aria-label="Language">
    <span className="lang-thumb" style={{transform: lang==='en'?'translateX(100%)':'translateX(0)'}}/>
    <button type="button" className={lang==='id'?'on':''} aria-pressed={lang==='id'} onClick={()=>setLang('id')}>ID</button>
    <button type="button" className={lang==='en'?'on':''} aria-pressed={lang==='en'} onClick={()=>setLang('en')}>EN</button>
  </div>
}

export default function Navbar({ page }){
  const { t } = useLang()
  const [open,setOpen]=useState(false),[active,setActive]=useState('home')
  useEffect(()=>{
    if(page!=='landing') return
    const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:'-45% 0px -50% 0px'})
    navTargets.forEach(id=>{const el=document.getElementById(id);el&&io.observe(el)})
    return()=>io.disconnect()
  },[page])
  const href = id => id==='portfolio' ? '#/portfolio' : '#'+id
  const current = page==='portfolio' ? 'portfolio' : active
  return <header className="nav">
    <a href="#home" className="logo" aria-label="Home">Portofolio</a>
    <ul className={open?'open':''}>{t.nav.map((label,i)=>{const id=navTargets[i];return <li key={id}><a className={'l '+(current===id?'on':'')} href={href(id)} onClick={()=>setOpen(false)}>{label}</a></li>})}</ul>
    <div className="nav-end">
      <LangToggle/>
      <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>
}
