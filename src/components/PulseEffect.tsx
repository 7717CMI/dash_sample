import { motion } from 'framer-motion'

interface PulseEffectProps {
  children: React.ReactNode
  className?: string
}

export function PulseEffect({ children, className = '' }: PulseEffectProps) {
  return (
    <motion.div
      className={className}
      animate={{
        scale: [1, 1.02, 1],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    >
      {children}
    </motion.div>
  )
}

export function ShimmerEffect({ className = '' }: { className?: string }) {
  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      animate={{
        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'linear'
      }}
      style={{
        background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
        backgroundSize: '200% 100%'
      }}
    />
  )
}


