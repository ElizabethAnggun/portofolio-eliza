import { motion } from 'framer-motion'
export const fadeUp = { hidden:{opacity:0,y:28}, show:{opacity:1,y:0,transition:{duration:.6,ease:[.22,1,.36,1]}} }
export const stagger = { hidden:{}, show:{transition:{staggerChildren:.1}} }
export const Reveal = ({ children, className, as:T='div', ...p }) => {
  const C = motion[T]
  return <C className={className} variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true,margin:'-60px'}} {...p}>{children}</C>
}
export const Stagger = ({ children, className }) =>
  <motion.div className={className} variants={stagger} initial="hidden" whileInView="show" viewport={{once:true,margin:'-60px'}}>{children}</motion.div>
