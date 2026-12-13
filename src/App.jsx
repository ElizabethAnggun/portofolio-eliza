import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CursorCloud from './components/CursorCloud'
import { Expertise, Journey, About, PortfolioPage, Contact, Footer } from './components/Sections'

// Router ringan berbasis hash, tanpa dependency tambahan.
// `#/portfolio` dan `#/portfolio/<kategori>` membuka halaman Portofolio terpisah,
// sedangkan hash biasa (mis. `#about`) tetap menjadi anchor di landing page.
const parseRoute = () => {
  const h = window.location.hash.replace(/^#/, '')
  if(h === '/portfolio' || h.startsWith('/portfolio/')) {
    const cat = h.split('/')[2]
    return { page:'portfolio', cat: cat ? decodeURIComponent(cat) : null }
  }
  return { page:'landing', anchor: h || null }
}

export default function App(){
  const [route,setRoute]=useState(parseRoute)
  useEffect(()=>{
    const onHash=()=>setRoute(parseRoute())
    window.addEventListener('hashchange',onHash)
    return()=>window.removeEventListener('hashchange',onHash)
  },[])
  useEffect(()=>{
    if(route.page==='portfolio'){window.scrollTo(0,0);return}
    if(route.anchor){const el=document.getElementById(route.anchor);if(el)requestAnimationFrame(()=>el.scrollIntoView({behavior:'smooth'}))}
  },[route])
  return <><CursorCloud/><Navbar page={route.page}/><main>
    {route.page==='portfolio'
      ? <PortfolioPage cat={route.cat}/>
      : <><Hero/><About/><Expertise/><Journey/><Contact/></>}
  </main><Footer/></>
}
