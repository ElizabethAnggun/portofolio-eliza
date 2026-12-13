import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/content'
import { tools } from '../data/tools'
import { useLang } from '../i18n'

export default function Hero(){
  const { t } = useLang()
  return <section id="home" className="hero sec" style={{paddingBottom:28}}>
    <div className="clouds" aria-hidden="true">
      <span className="cl cl1"/><span className="cl cl2"/><span className="cl cl3"/><span className="cl cl4"/><span className="cl cl5"/>
    </div>
    <div className="hero-inner">
      <motion.div className="hero-side hero-side-l" initial={{opacity:0,x:-26}} whileInView={{opacity:1,x:0}} viewport={{once:false}} transition={{delay:.3,duration:.6}}>
        <a className="btn" href="#expertise">{t.hero.ctaWork} <ArrowUpRight size={18}/></a>
      </motion.div>
      <div className="hero-center">
        <motion.h1 className="hh" initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:false}} transition={{duration:.6}}>
          {t.hero.greet}<span className="o">{t.hero.name}</span><br/><span className="o">{t.hero.role}</span>{t.hero.roleAfter}
        </motion.h1>
        <motion.div className="stage" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:false}} transition={{delay:.25,duration:.8}}>
          <img className="shot" src={profile.photo} alt="Portrait of Elizabeth Anggun" width="620" height="990"/>
          <div className="orbit" aria-hidden="true">
            {tools.map((tl,i)=><motion.span key={tl.name} className="lg" title={tl.name}
              style={{left:`calc(${tl.x} - 26px)`,top:`calc(${tl.y} - 26px)`}}
              animate={{y:[0,-14,0]}}
              transition={{repeat:Infinity,repeatType:'reverse',duration:2.6+(i%5)*.4,ease:'easeInOut',delay:i*.25}}>
              <img src={tl.src} alt="" width="28" height="28" loading="lazy" style={{transform:`rotate(${tl.rot}deg)`}}/>
            </motion.span>)}
          </div>
        </motion.div>
      </div>
      <motion.div className="hero-side hero-side-r" initial={{opacity:0,x:26}} whileInView={{opacity:1,x:0}} viewport={{once:false}} transition={{delay:.3,duration:.6}}>
        <a className="btn ghost" href="#contact">{t.hero.ctaContact}</a>
      </motion.div>
    </div>
  </section>
}
