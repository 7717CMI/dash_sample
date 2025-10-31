import { User, MousePointer, DollarSign, Package, Check } from 'lucide-react'
import { activeUsers } from '../data/dashboardData'

interface StatItemProps {
  icon: typeof User
  value: string
  label: string
}

function StatItem({ icon: Icon, value, label }: StatItemProps) {
  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-electric-blue/10 dark:bg-electric-blue/20 rounded-full flex items-center justify-center flex-shrink-0">
          <Icon className="text-electric-blue" size={20} />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">{value}</h3>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">{label}</p>
        </div>
        <Check className="text-success" size={20} />
      </div>
    </div>
  )
}

export function StatsBar() {
  const stats = [
    { icon: User, value: activeUsers.users.toLocaleString(), label: 'Users' },
    { icon: MousePointer, value: (activeUsers.clicks / 1000000).toFixed(2) + 'm', label: 'Clicks' },
    { icon: DollarSign, value: `$${activeUsers.sales.toLocaleString()}`, label: 'Sales' },
    { icon: Package, value: activeUsers.items.toLocaleString(), label: 'Items' }
  ]

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">Active Users</h3>
        <p className="text-sm text-success font-medium">+23% than last week</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatItem key={index} icon={stat.icon} value={stat.value} label={stat.label} />
        ))}
      </div>
    </div>
  )
}
