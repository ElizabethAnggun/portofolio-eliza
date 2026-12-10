import { motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { profile } from '../data/content'
import { useLang } from '../i18n'

const CDN='https://cdn.jsdelivr.net/gh/devicons/devicon/icons'
const tools=[
  {name:'Docker',src:`${CDN}/docker/docker-original.svg`,x:'26%',y:'7%',rot:-10},
  {name:'Linux',src:`${CDN}/linux/linux-original.svg`,x:'16%',y:'21%',rot:8},
  {name:'Nginx',src:`${CDN}/nginx/nginx-original.svg`,x:'9%',y:'36%',rot:-6},
  {name:'Git',src:`${CDN}/git/git-original.svg`,x:'24%',y:'53%',rot:12},
  {name:'HTML5',src:`${CDN}/html5/html5-original.svg`,x:'13%',y:'70%',rot:-9},
  {name:'TypeScript',src:`${CDN}/typescript/typescript-original.svg`,x:'19%',y:'87%',rot:7},
  {name:'GitHub',src:`${CDN}/github/github-original.svg`,x:'74%',y:'10%',rot:9},
  {name:'JavaScript',src:`${CDN}/javascript/javascript-original.svg`,x:'85%',y:'24%',rot:-8},
  {name:'React',src:`${CDN}/react/react-original.svg`,x:'91%',y:'38%',rot:11},
  {name:'Next.js',src:`${CDN}/nextjs/nextjs-original.svg`,x:'76%',y:'56%',rot:-7},
  {name:'CSS3',src:`${CDN}/css3/css3-original.svg`,x:'87%',y:'72%',rot:6},
  {name:'PostgreSQL',src:`${CDN}/postgresql/postgresql-original.svg`,x:'81%',y:'88%',rot:-11},
]

export default function Hero(){
  const { t } = useLang()
  return <section id="home" className="hero sec" style={{paddingBottom:0}}>
    <motion.span className="badge" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.5}}><i className="dot"/>{t.hero.badge}</motion.span>
    <motion.h1 className="hh" initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
      {t.hero.greet}<span className="o">{t.hero.name}</span><br/><span className="o">{t.hero.role}</span>{t.hero.roleAfter}
    </motion.h1>
    <motion.div className="stage" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.25,duration:.8}}>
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
    <motion.div className="ctas" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.6,duration:.6}}>
      <a className="btn" href="#portfolio">{t.hero.ctaWork} <ArrowUpRight size={18}/></a>
      <a className="btn ghost" href="#contact">{t.hero.ctaContact}</a>
    </motion.div>
    <div className="scroll">{t.hero.scroll}<motion.span animate={{y:[0,6,0]}} transition={{repeat:Infinity,duration:1.6}}><ChevronDown size={18}/></motion.span></div>
  </section>
}
