import { motion } from 'framer-motion'
// Animasi scroll standar: elemen jatuh dari atas dengan blur lalu mendarat memantul.
// `show` tidak memakai `once`, jadi animasi ini selalu terulang setiap kali di-scroll.
export const fallDown = {
  hidden:{opacity:0,y:-48,filter:'blur(5px)'},
  show:{opacity:1,y:0,filter:'blur(0px)',transition:{type:'spring',stiffness:82,damping:14,mass:1}},
}
export const fallStagger = { hidden:{}, show:{transition:{staggerChildren:.12,delayChildren:.05}} }

const viewport = { once:false, amount:'some' }

export const Reveal = ({ children, className, as:T='div', ...p }) => {
  const C = motion[T]
  return <C className={className} variants={fallDown} initial="hidden" whileInView="show" viewport={viewport} {...p}>{children}</C>
}
export const Stagger = ({ children, className }) =>
  <motion.div className={className} variants={fallStagger} initial="hidden" whileInView="show" viewport={viewport}>{children}</motion.div>
