import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { ArrowUpRight, X } from 'lucide-react'
import { Reveal, fallDown, fallStagger } from '../animations/animationVariants'
import CircularCarousel from './CircularCarousel'
import { profile, navTargets } from '../data/content'
import { tools } from '../data/tools'
import { useLang } from '../i18n'

export function Expertise(){
  const { t } = useLang()
  const countOf = c => t.portfolio.items.filter(p=>p.cat===c).length
  return <section id="expertise" className="sec dark">
    <div className="wrap">
    <motion.div variants={fallStagger} initial="hidden" whileInView="show" viewport={{once:false,amount:'some'}}>
      <motion.h2 variants={fallDown}>{t.expertise.titlePre}<span className="o">{t.expertise.titleHl}</span></motion.h2>
      <motion.p className="muted" style={{marginTop:10}} variants={fallDown}>{t.expertise.hint}</motion.p>
      <motion.div className="exgrid" variants={fallDown}>
        {t.expertise.items.map((e,i)=>{const I=Icons[e.icon];const cnt=countOf(e.cat);return (
          <a key={e.n} className={'exfolder v'+(i%3+1)} href={'#/portfolio/'+encodeURIComponent(e.cat)}>
            <span className="exf-back"/>
            <span className="exf-stack">
              {e.thumb?<img src={e.thumb} alt={e.title} loading="lazy"/>:<span className="exf-ph"><I size={40}/></span>}
            </span>
            <span className="exf-front">
              {cnt>0&&<span className="exf-count">{cnt} {t.expertise.projectsLabel}</span>}
              <span className="exf-title">{e.title}</span>
              <span className="exf-arrow"><span>{t.expertise.viewProjects}</span> <ArrowUpRight size={18}/></span>
            </span>
          </a>
        )})}
      </motion.div>
    </motion.div>
  </div></section>
}
export function Journey(){
  const { t } = useLang()
  const [narrow,setNarrow]=useState(false)
  useEffect(()=>{
    const q=window.matchMedia('(max-width:700px)')
    const update=()=>setNarrow(q.matches)
    update()
    q.addEventListener('change',update)
    return()=>q.removeEventListener('change',update)
  },[])
  return <section id="journey" className="sec">
    <div className="jdeco" aria-hidden="true">
      <span className="jf jf-sun"><Icons.Sun/></span>
      <span className="jf jf-moon"><Icons.Moon/></span>
      <span className="jf jf-star s1"><Icons.Star/></span>
      <span className="jf jf-star s2"><Icons.Star/></span>
      <span className="jf jf-star s3"><Icons.Star/></span>
      <span className="jf jf-star s4"><Icons.Star/></span>
      <span className="jf jf-star s5"><Icons.Star/></span>
      <span className="jf jf-star s6"><Icons.Star/></span>
      <span className="jf jf-star s7"><Icons.Star/></span>
    </div>
    <div className="wrap">
    <Reveal><h2 style={{textAlign:'center'}}>{t.journey.titlePre}<span className="o">{t.journey.titleHl}</span></h2></Reveal>
    <Reveal><p className="jdesc muted">{t.journey.desc}</p></Reveal>
    <div className="jcar">
      <CircularCarousel items={t.journey.photos} preset="cylinder" intro="rise"
        cardWidth={narrow?170:300} aspectRatio={4/3} gap={narrow?16:30} speed={9} cornerRadius={16} fadeColor="#ffffff"/>
    </div>
  </div></section>
}
export function About(){
  const { t } = useLang()
  return <section id="about" className="sec about">
    <div className="wrap">
    <div className="abtop">
      <Reveal className="abphoto">
        <img src={profile.photoAbout} alt={profile.name} loading="lazy" width="354" height="472"/>
      </Reveal>
      <div className="abcol">
        <Reveal>
          <h2 className="abhi"><span>{t.about.hi}</span> {t.about.im} {profile.name}</h2>
          <p className="abintro">{t.about.desc}</p>
        </Reveal>
        <Reveal className="abrow">
          <div className="abblock">
            <h3 className="absub">{t.about.education}</h3>
            <div className="abinfo">{t.about.info.map((x,i)=><span key={x} className={i===0?'lead':''}>{x}</span>)}</div>
          </div>
          <div className="abblock">
            <h3 className="absub">{t.about.toolSet}</h3>
            <div className="abtools">{tools.map(x=><img key={x.name} src={x.src} alt={x.name} title={x.name} loading="lazy"/>) }</div>
          </div>
        </Reveal>
        <Reveal>
          <h3 className="absub">{t.about.skills}</h3>
          <div className="abskills">{t.about.topSkills.map((s,i)=><span key={s} className={i%2?'sk2':'sk1'}>{s}</span>)}</div>
        </Reveal>
      </div>
    </div>
  </div></section>
}
export function PortfolioPage({ cat }){
  const { t } = useLang()
  const cats=t.portfolio.categories
  const catIndex=c=>{const i=cats.indexOf(c);return i>0?i:0}
  const locked=!!cat&&catIndex(cat)>0
  const [catIdx,setCatIdx]=useState(()=>catIndex(cat))
  const [sel,setSel]=useState(null)
  useEffect(()=>{setCatIdx(catIndex(cat));setSel(null)},[cat])
  const pick=i=>{setCatIdx(i);window.history.replaceState(null,'','#/portfolio'+(i?'/'+cats[i]:''))}
  const filtered=t.portfolio.items.filter(p=>catIdx===0||p.cat===cats[catIdx])
  const Card=p=><motion.button layout key={p.n} className="pc" initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.95}} onClick={()=>setSel(p)}>
    <div className="th">{p.thumb?<img src={p.thumb} alt={p.name+' thumbnail'} loading="lazy"/>:<div>{p.name}</div>}</div>
    <div className="pb"><span className="tag">{p.cat}</span><span className="tag" style={{background:'#eef4d9',color:'#7f8c2f'}}>{p.status}</span>
      <h3>{p.n}. {p.name}</h3><p>{p.desc.slice(0,110)}…</p><span className="vp">{t.portfolio.view} <ArrowUpRight size={16}/></span></div>
  </motion.button>
  const filters=<div className="filters" role="tablist">{cats.map((c,i)=><button key={c} role="tab" aria-selected={catIdx===i} className={'fl '+(catIdx===i?'on':'')} onClick={()=>pick(i)}>{c}</button>)}</div>
  return <section id="portfolio" className="sec"><div className="wrap">
    <Reveal><h2>{t.portfolio.titlePre}<span className="o">{t.portfolio.titleHl}</span></h2></Reveal>
    <Reveal><div className="pfback"><a className="allback" href={locked?'#expertise':'#home'}><Icons.ArrowLeft size={18}/>{locked?t.portfolio.backExpertise:t.portfolio.backHome}</a></div></Reveal>
    {!locked&&filters}
    {filtered.length
      ? <motion.div layout className="grid"><AnimatePresence mode="popLayout">{filtered.map(Card)}</AnimatePresence></motion.div>
      : <p className="muted pfempty">{t.portfolio.empty}</p>}
  </div>
    <AnimatePresence>{sel&&<motion.div className="modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSel(null)} role="dialog" aria-modal="true" aria-label={sel.name}>
      <motion.div className="mb" initial={{y:40,opacity:0}} animate={{y:0,opacity:1}} exit={{y:40,opacity:0}} onClick={e=>e.stopPropagation()}>
        <button className="x" aria-label="Close" onClick={()=>setSel(null)}><X size={18}/></button>
        <span className="tag">{sel.cat}</span><span className="tag" style={{background:'#eef4d9',color:'#7f8c2f'}}>{sel.status}</span>
        <h2 style={{margin:'12px 0'}}>{sel.name}</h2><p className="muted">{sel.desc}</p>
        <div className="chips">{sel.tech.map(tt=><span key={tt} className="chip" style={{background:'#e6f1fa'}}>{tt}</span>)}</div>
        <div style={{marginTop:20}}>{sel.link?<a className="btn" href={sel.link} target="_blank" rel="noreferrer">{t.portfolio.open}</a>:<span className="muted">{t.portfolio.noLink}</span>}</div>
      </motion.div></motion.div>}</AnimatePresence>
  </section>
}
export function Contact(){
  const { t } = useLang()
  const social = l => (profile.socials.find(s => s.label === l) || {}).href || '#'
  const links = [
    { label:'Gmail', href:'mailto:'+profile.email, Icon:Icons.Mail },
    { label:'GitHub', href:social('GitHub'), Icon:Icons.Github },
    { label:'LinkedIn', href:social('LinkedIn'), Icon:Icons.Linkedin },
    { label:'Instagram', href:social('Instagram'), Icon:Icons.Instagram },
  ]
  return <section id="contact" className="sec cta"><div className="wrap">
    <Reveal><h2>{t.contact.titlePre}<br/><span className="o">{t.contact.titleHl}</span></h2><p className="muted" style={{maxWidth:560,margin:'14px auto 0'}}>{t.contact.desc}</p></Reveal>
    <Reveal><a className="ctabtn" href="https://wa.me/62895387490033" target="_blank" rel="noreferrer"><Icons.ArrowRight size={18}/>{t.contact.getInTouch}</a></Reveal>
    <Reveal><div className="csocials">{links.map(({label,href,Icon})=><a key={label} href={href} aria-label={label} title={label} {...(href.startsWith('http')?{target:'_blank',rel:'noreferrer'}:{})}><Icon size={19}/></a>)}</div></Reveal>
  </div></section>
}
export function Footer(){
  const { t } = useLang()
  return <footer><div className="ft"><div style={{maxWidth:340}}><div className="logo" style={{fontSize:'1.25rem'}}>Portofolio</div><p style={{fontWeight:600,marginTop:8}}>{profile.name}</p><p className="muted" style={{color:'#a7c5de',marginTop:6}}>{t.footer.about}</p></div>
    <div><b>{t.footer.nav}</b><ul className="fnav" style={{marginTop:10}}>{t.nav.map((label,i)=>{const id=navTargets[i];return <li key={id}><a href={id==='portfolio'?'#/portfolio':'#'+id}>{label}</a></li>})}</ul></div>
    <div><b>{t.footer.contact}</b><ul className="fcontact" style={{marginTop:10}}><li><a href={'mailto:'+profile.email}>{profile.email}</a></li>{profile.socials.map(s=><li key={s.label}><a href={s.href}>{s.label}</a></li>)}</ul></div></div>
    <p className="copy">© {new Date().getFullYear()} {profile.name}. {t.footer.rights}</p></footer>
}
