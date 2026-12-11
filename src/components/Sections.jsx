import { useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import * as Icons from 'lucide-react'
import { ArrowUpRight, X } from 'lucide-react'
import { Reveal, fallDown, fallStagger } from '../animations/animationVariants'
import { profile, navTargets } from '../data/content'
import { useLang } from '../i18n'

export function Expertise(){
  const { t } = useLang()
  const [sel,setSel]=useState(null)
  const SelI = sel ? Icons[sel.icon] : null
  return <section id="expertise" className="sec dark">
    <div className="exdeco" aria-hidden="true">
      <span className="fd1">✦</span><span className="fd2">✧</span><span className="fd3">★</span><span className="fd4">✿</span>
      <span className="fd5">✦</span><span className="fd6">✧</span><span className="fd7">★</span><span className="fd8">✿</span>
      <span className="fd9">✦</span><span className="fd10">✧</span><span className="fd11">★</span><span className="fd12">✿</span>
      <span className="fd13">✦</span><span className="fd14">✧</span><span className="fd15">★</span><span className="fd16">✦</span>
    </div>
    <div className="wrap">
    <motion.div variants={fallStagger} initial="hidden" whileInView="show" viewport={{once:false,amount:'some'}}>
      <motion.h2 variants={fallDown}>{t.expertise.titlePre}<span className="o">{t.expertise.titleHl}</span></motion.h2>
      <motion.p className="muted" style={{marginTop:10}} variants={fallDown}>{t.expertise.hint}</motion.p>
      <motion.div className="exgrid" variants={fallDown}>
        {t.expertise.items.map(e=>{const I=Icons[e.icon];return <article key={e.n} className="ex">
          <div className="exth">
            {e.thumb?<img src={e.thumb} alt={e.title} loading="lazy"/>:<div className="exph"><I size={46}/></div>}
            <span className="num">{e.n}</span>
          </div>
          <div className="exbody">
            <h3>{e.title}</h3><p className="muted">{e.desc}</p>
            <button className="vd" onClick={()=>setSel(e)}><span>{t.expertise.viewDetails}</span> <ArrowUpRight size={18}/></button>
          </div>
        </article>})}
      </motion.div>
    </motion.div>
    <AnimatePresence>{sel&&<motion.div className="modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSel(null)} role="dialog" aria-modal="true" aria-label={sel.title}>
      <motion.div className="mb" initial={{y:40,opacity:0}} animate={{y:0,opacity:1}} exit={{y:40,opacity:0}} onClick={e=>e.stopPropagation()}>
        <button className="x" aria-label="Close" onClick={()=>setSel(null)}><X size={18}/></button>
        <div className="exhero">{(sel.doc||sel.thumb)?<img src={sel.doc||sel.thumb} alt={'Documentation of '+sel.title} loading="lazy"/>:<div className="exph"><SelI size={54}/></div>}</div>
        <h2 style={{margin:'18px 0 10px'}}>{sel.title}</h2>
        <p className="muted">{sel.overview||sel.desc}</p>
        <div className="chips" style={{marginTop:20}}>{sel.skills.map(s=><span className="chip" key={s}>{s}</span>)}</div>
      </motion.div></motion.div>}</AnimatePresence>
  </div></section>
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
  return <section id="about" className="sec about"><div className="wrap">
    <div className="abtop">
      <Reveal className="abframe">
        <div className="abcheck">
          <div className="abinner">
            <img src={profile.photoAbout} alt={profile.name} loading="lazy" width="1080" height="1350"/>
          </div>
        </div>
        <span className="abdeco cat1" aria-hidden="true">🐱</span>
        <span className="abdeco star1" aria-hidden="true">⭐</span>
        <span className="abdeco star2" aria-hidden="true">✨</span>
        <span className="abdeco cat2" aria-hidden="true">🐈</span>
        <span className="abdeco bunny" aria-hidden="true">🐰</span>
      </Reveal>
      <div className="abcol">
        <Reveal>
          <h3 className="absub">{t.about.label}</h3>
          <h2 className="abname">{profile.name}</h2>
          <p className="abintro"><b>{t.about.hi}</b> {t.about.desc}</p>
        </Reveal>
        <Reveal>
          <h3 className="absub">{t.about.education}</h3>
          <div className="abinfo">{t.about.info.map((x,i)=><span key={x} className={i===0?'lead':''}>{x}</span>)}</div>
        </Reveal>
        <Reveal>
          <h3 className="absub">{t.about.skills}</h3>
          <div className="abskills">{t.about.topSkills.map(s=><span key={s}>{s}</span>)}</div>
        </Reveal>
      </div>
    </div>
  </div></section>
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
    <Reveal><a className="ctabtn" href={social('LinkedIn')} target="_blank" rel="noreferrer"><Icons.ArrowRight size={18}/>{t.contact.getInTouch}</a></Reveal>
    <Reveal><div className="csocials">{links.map(({label,href,Icon})=><a key={label} href={href} aria-label={label} title={label} {...(href.startsWith('http')?{target:'_blank',rel:'noreferrer'}:{})}><Icon size={19}/></a>)}</div></Reveal>
  </div></section>
}
export function Footer(){
  const { t } = useLang()
  return <footer><div className="ft"><div style={{maxWidth:340}}><div className="logo" style={{fontSize:'1.4rem'}}>Portofolio</div><p style={{fontWeight:600,marginTop:8}}>{profile.name}</p><p className="muted" style={{color:'#56819f',marginTop:6}}>{t.footer.about}</p></div>
    <div><b>{t.footer.nav}</b><ul style={{marginTop:10}}>{t.nav.map((label,i)=>{const id=navTargets[i];return <li key={id}><a href={'#'+id}>{label}</a></li>})}</ul></div>
    <div><b>{t.footer.contact}</b><ul style={{marginTop:10}}><li><a href={'mailto:'+profile.email}>{profile.email}</a></li>{profile.socials.map(s=><li key={s.label}><a href={s.href}>{s.label}</a></li>)}</ul></div></div>
    <p className="copy">© {new Date().getFullYear()} {profile.name}. {t.footer.rights}</p></footer>
}
