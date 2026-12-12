import { motion as Motion, useReducedMotion } from 'framer-motion'

export default function Reveal({ children, className, delay = 0 }) {
    const reduced = useReducedMotion()
    return (
        <Motion.div className={className}
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px 60px 0px' }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
            {children}
        </Motion.div>
    )
}
