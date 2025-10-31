import { Wallet, Users, UserPlus, ShoppingCart, TrendingUp, TrendingDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { KPIData } from '../data/dashboardData'

interface KPICardProps {
  data: KPIData
}

const iconMap: Record<string, typeof Wallet> = {
  wallet: Wallet,
  users: Users,
  'user-plus': UserPlus,
  'shopping-cart': ShoppingCart
}

export function KPICard({ data }: KPICardProps) {
  const Icon = iconMap[data.icon] || Wallet
  const isPositive = data.change > 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.02,
        y: -4,
        transition: { duration: 0.2 }
      }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)] transition-all cursor-pointer"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-1">{data.title}</p>
          <h3 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{data.value}</h3>
        </div>
        <div className="w-12 h-12 bg-electric-blue/10 dark:bg-electric-blue/20 rounded-full flex items-center justify-center">
          <Icon className="text-electric-blue" size={20} />
        </div>
      </div>
      <div className="flex items-center gap-1">
        {isPositive ? (
          <TrendingUp className="text-success" size={16} />
        ) : (
          <TrendingDown className="text-error" size={16} />
        )}
        <span className={`text-sm font-semibold ${isPositive ? 'text-success' : 'text-error'}`}>
          {Math.abs(data.change)}%
        </span>
        <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">than last month</span>
      </div>
    </motion.div>
  )
}
