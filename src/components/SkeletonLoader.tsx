import { motion } from 'framer-motion'

interface SkeletonLoaderProps {
  className?: string
  variant?: 'card' | 'text' | 'circle' | 'rect'
  width?: string
  height?: string
}

export function SkeletonLoader({ 
  className = '', 
  variant = 'rect',
  width,
  height 
}: SkeletonLoaderProps) {
  const baseClasses = 'bg-gray-200 dark:bg-navy-light rounded animate-pulse'
  
  const variantClasses = {
    card: 'rounded-xl p-6',
    text: 'h-4 rounded',
    circle: 'rounded-full',
    rect: 'rounded'
  }

  const shimmerVariants = {
    animate: {
      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'linear'
      }
    }
  }

  return (
    <motion.div
      variants={shimmerVariants}
      animate="animate"
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={{
        width: width || '100%',
        height: height || '100%',
        background: 'linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.1) 100%)',
        backgroundSize: '200% 100%'
      }}
    />
  )
}

export function CardSkeleton() {
  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-8 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)] space-y-4">
      <div className="flex justify-between items-start">
        <div className="flex-1 space-y-3">
          <SkeletonLoader variant="text" height="16px" width="60%" />
          <SkeletonLoader variant="text" height="32px" width="40%" />
        </div>
        <SkeletonLoader variant="circle" width="64px" height="64px" />
      </div>
      <div className="flex items-center gap-2 pt-4 border-t border-gray-100 dark:border-navy-light">
        <SkeletonLoader variant="circle" width="20px" height="20px" />
        <SkeletonLoader variant="text" height="16px" width="80px" />
      </div>
    </div>
  )
}

export function ChartSkeleton() {
  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="space-y-4 mb-6">
        <SkeletonLoader variant="text" height="24px" width="40%" />
        <SkeletonLoader variant="text" height="16px" width="60%" />
      </div>
      <SkeletonLoader variant="rect" height="300px" />
    </div>
  )
}

