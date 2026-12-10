import { useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import * as Icons from 'lucide-react'
import { ArrowUpRight, X, Sparkles } from 'lucide-react'
import { Reveal, Stagger, fadeUp } from '../animations/animationVariants'
import { profile, navTargets } from '../data/content'
import { useLang } from '../i18n'

export function Expertise(){
  const { t } = useLang()
  return <section id="expertise" className="sec dark"><div className="wrap">
    <Reveal><h2>{t.expertise.titlePre}<span className="o">{t.expertise.titleHl}</span></h2><p className="muted" style={{marginTop:10}}>{t.expertise.hint}</p></Reveal>
    <motion.div className="cards" style={{marginTop:32}} tabIndex={0} aria-label="Expertise carousel">
      {t.expertise.items.map(e=>{const I=Icons[e.icon];return <motion.article key={e.n} className="ex" variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true}}>
        <span className="num">{e.n}</span><div className="ic"><I/></div><h3>{e.title}</h3><p className="muted" style={{marginTop:8}}>{e.desc}</p>
        <div className="chips">{e.skills.map(s=><span className="chip" key={s}>{s}</span>)}</div></motion.article>})}
    </motion.div></div></section>
}
export function Journey(){
  const { t } = useLang()
  const ref=useRef(null);const {scrollYProgress}=useScroll({target:ref,offset:['start 70%','end 60%']})
  const h=useSpring(scrollYProgress,{stiffness:90,damping:25})
  return <section id="journey" className="sec"><div className="wrap">
    <Reveal><h2 style={{textAlign:'center'}}>{t.journey.titlePre}<span className="o">{t.journey.titleHl}</span></h2></Reveal>
    <div className="tl" ref={ref}><motion.div className="fill" style={{scaleY:h,height:'100%'}}/>
      {t.journey.items.map((j,i)=><Reveal className="ti" key={i}><div className="a"><h3>{j.title}</h3><p className="per">{t.journey.period}</p></div><p className="muted">{j.desc}</p></Reveal>)}
    </div></div></section>
}
export function About(){
  const { t } = useLang()
  return <section id="about" className="sec about">
    <Reveal><img src={profile.photo} alt="Elizabeth Anggun" loading="lazy" width="620" height="990"/></Reveal>
    <Reveal><h2>{t.about.titlePre}<span className="o">{t.about.titleHl}</span></h2>
      <p className="muted" style={{marginTop:14}}>{t.about.desc}</p>
      <div className="traits">{t.about.traits.map(tr=><div key={tr}><Sparkles size={16} color="#5798d7"/>{tr}</div>)}</div>
      <a className="btn" href="#contact">{t.about.cta} <ArrowUpRight size={18}/></a></Reveal>
  </section>
}
export function Portfolio(){
  const { t } = useLang()
  const cats=t.portfolio.categories
  const [catIdx,setCatIdx]=useState(0),[sel,setSel]=useState(null)
  const list=t.portfolio.items.filter(p=>catIdx===0||p.cat===cats[catIdx])
  return <section id="portfolio" className="sec"><div className="wrap">
    <Reveal><h2>{t.portfolio.titlePre}<span className="o">{t.portfolio.titleHl}</span></h2></Reveal>
    <div className="filters" role="tablist">{cats.map((c,i)=><button key={c} role="tab" aria-selected={catIdx===i} className={'fl '+(catIdx===i?'on':'')} onClick={()=>setCatIdx(i)}>{c}</button>)}</div>
    <motion.div layout className="grid"><AnimatePresence mode="popLayout">
      {list.map(p=><motion.button layout key={p.n} className="pc" initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.95}} onClick={()=>setSel(p)}>
        <div className="th">{p.thumb?<img src={p.thumb} alt={p.name+' thumbnail'} loading="lazy"/>:<div>{p.name}</div>}</div>
        <div className="pb"><span className="tag">{p.cat}</span><span className="tag" style={{background:'#eef4d9',color:'#7f8c2f'}}>{p.status}</span>
          <h3>{p.n}. {p.name}</h3><p>{p.desc.slice(0,110)}…</p><span className="vp">{t.portfolio.view} <ArrowUpRight size={16}/></span></div>
      </motion.button>)}</AnimatePresence></motion.div></div>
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
export function Achievements(){
  const { t } = useLang()
  return <section className="sec dark"><div className="wrap">
    <Reveal><h2 style={{textAlign:'center'}}>{t.achievements.titlePre}<span className="o">{t.achievements.titleHl}</span></h2></Reveal>
    <Stagger className="ach">{t.achievements.items.map(a=><motion.div className="ac" variants={fadeUp} key={a.title}><Icons.Flag color="#5798d7"/><h3 style={{margin:'12px 0 6px'}}>{a.title}</h3><p className="muted">{a.text}</p></motion.div>)}</Stagger>
  </div></section>
}
export function Contact(){
  const { t } = useLang()
  const [f,setF]=useState({name:'',email:'',subject:'',message:''}),[err,setErr]=useState({}),[ok,setOk]=useState(false)
  const submit=e=>{e.preventDefault();const x={}
    if(!f.name.trim())x.name=t.contact.err.name
    if(!/^\S+@\S+\.\S+$/.test(f.email))x.email=t.contact.err.email
    if(!f.subject.trim())x.subject=t.contact.err.subject
    if(f.message.trim().length<10)x.message=t.contact.err.message
    setErr(x);setOk(!Object.keys(x).length)}
  const field=(k,label,T='input')=>{const C=T;return <div><label htmlFor={k}>{label}</label><C id={k} rows={5} value={f[k]} aria-invalid={!!err[k]} onChange={e=>setF({...f,[k]:e.target.value})}/>{err[k]&&<span className="err">{err[k]}</span>}</div>}
  const mail=`mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(f.message+'\n\n— '+f.name+' ('+f.email+')')}`
  return <section id="contact" className="sec cta"><div className="wrap">
    <Reveal><h2>{t.contact.titlePre}<br/><span className="o">{t.contact.titleHl}</span></h2><p className="muted" style={{maxWidth:560,margin:'14px auto 0'}}>{t.contact.desc}</p></Reveal>
    <form onSubmit={submit} noValidate><div className="two">{field('name',t.contact.labels.name)}{field('email',t.contact.labels.email)}</div>{field('subject',t.contact.labels.subject)}{field('message',t.contact.labels.message,'textarea')}
      <button className="btn" type="submit" style={{justifySelf:'start'}}>{t.contact.send} <ArrowUpRight size={18}/></button>
      {ok&&<div className="fb" role="status">{t.contact.fbPre}<b>{t.contact.fbNot}</b>{t.contact.fbMid}<a className="o" href={mail}><b>{t.contact.fbLink}</b></a>{t.contact.fbPost}</div>}</form>
    <div className="links"><a href={'mailto:'+profile.email}>{profile.email}</a>{profile.socials.map(s=><a key={s.label} href={s.href}>{s.label}</a>)}</div>
  </div></section>
}
export function Blog(){
  const { t } = useLang()
  return <section className="sec" style={{background:'var(--off)'}}><div className="wrap">
    <Reveal><h2>{t.blog.titlePre}<span className="o">{t.blog.titleHl}</span></h2><div className="chips">{t.blog.cats.map(c=><span key={c} className="tag">{c}</span>)}</div></Reveal>
    {t.blog.posts.length?<div className="grid" style={{marginTop:28}}>{t.blog.posts.map(p=><a key={p.title} href={p.href} className="pc"><div className="pb"><span className="tag">{p.cat}</span><h3>{p.title}</h3><p>{p.excerpt}</p></div></a>)}</div>
    :<div className="empty">{t.blog.emptyPre}<code>src/data/content.js</code> → <code>posts</code>.</div>}
  </div></section>
}
export function Footer(){
  const { t } = useLang()
  return <footer><div className="ft"><div style={{maxWidth:340}}><div className="logo" style={{fontSize:'1.4rem'}}>Portofolio</div><p style={{fontWeight:600,marginTop:8}}>{profile.name}</p><p className="muted" style={{color:'#56819f',marginTop:6}}>{t.footer.about}</p></div>
    <div><b>{t.footer.nav}</b><ul style={{marginTop:10}}>{t.nav.map((label,i)=>{const id=navTargets[i];return <li key={id}><a href={'#'+id}>{label}</a></li>})}</ul></div>
    <div><b>{t.footer.contact}</b><ul style={{marginTop:10}}><li><a href={'mailto:'+profile.email}>{profile.email}</a></li>{profile.socials.map(s=><li key={s.label}><a href={s.href}>{s.label}</a></li>)}</ul></div></div>
    <p className="copy">© {new Date().getFullYear()} {profile.name}. {t.footer.rights}</p></footer>
}
