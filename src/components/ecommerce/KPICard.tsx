import { DollarSign, ShoppingCart, Users, TrendingUp, CreditCard, Repeat, TrendingDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { KPIMetric } from '../../data/ecommerceData'

interface KPICardProps {
  metric: KPIMetric
  index?: number
}

const iconMap: Record<string, typeof DollarSign> = {
  'dollar-sign': DollarSign,
  'shopping-cart': ShoppingCart,
  'users': Users,
  'trending-up': TrendingUp,
  'credit-card': CreditCard,
  'repeat': Repeat
}

export function EcommerceKPICard({ metric, index = 0 }: KPICardProps) {
  const Icon = iconMap[metric.icon] || DollarSign

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: index * 0.1,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  }

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ 
        scale: 1.02,
        y: -4,
        transition: { duration: 0.2 }
      }}
      whileInView={{ 
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 }
      }}
      viewport={{ once: true, margin: "-50px" }}
      className="bg-white dark:bg-navy-card rounded-xl p-8 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)] hover:shadow-lg dark:hover:shadow-[0_8px_30px_rgba(0,117,255,0.25)] transition-all relative overflow-hidden min-h-[160px] cursor-pointer group"
    >
      <motion.div 
        className="absolute top-2 right-2 w-20 h-20 opacity-5 group-hover:opacity-10 transition-opacity" 
        style={{ backgroundColor: metric.color }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.1, 0.05]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        <div className="w-full h-full rounded-full blur-2xl"></div>
      </motion.div>
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1 pr-4">
            <p className="text-base font-medium text-text-secondary-light dark:text-text-secondary-dark mb-3">
              {metric.title}
            </p>
            <h3 className="text-4xl font-bold text-text-primary-light dark:text-text-primary-dark leading-tight">
              {metric.value}
            </h3>
          </div>
          <div
            className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${metric.color}15` }}
          >
            <Icon style={{ color: metric.color }} size={28} />
          </div>
        </div>
        <div className="flex items-center gap-2 mt-auto pt-4 border-t border-gray-100 dark:border-navy-light">
          {metric.trend === 'up' ? (
            <TrendingUp className="text-success flex-shrink-0" size={20} />
          ) : (
            <TrendingDown className="text-error flex-shrink-0" size={20} />
          )}
          <span className={`text-base font-semibold ${metric.trend === 'up' ? 'text-success' : 'text-error'}`}>
            {Math.abs(metric.change)}%
          </span>
          <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark ml-1">
            vs last month
          </span>
        </div>
      </div>
    </motion.div>
  )
}
