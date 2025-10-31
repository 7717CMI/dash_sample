import { orderStatuses } from '../../data/ecommerceData'
import { CheckCircle, Package, Truck, Clock } from 'lucide-react'

const iconMap: Record<string, typeof CheckCircle> = {
  'Delivered': CheckCircle,
  'Processing': Package,
  'Shipped': Truck,
  'Pending': Clock
}

export function OrderStatusCards() {
  const totalOrders = orderStatuses.reduce((sum, status) => sum + status.count, 0)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {orderStatuses.map((status, index) => {
        const Icon = iconMap[status.status] || Package
        return (
          <div
            key={index}
            className="bg-white dark:bg-navy-card rounded-xl p-7 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)] hover:scale-[1.01] transition-transform"
          >
            <div className="flex items-center justify-between mb-6">
              <div
                className="w-14 h-14 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${status.color}15` }}
              >
                <Icon style={{ color: status.color }} size={26} />
              </div>
              <div className="flex flex-col items-end">
                <span
                  className="text-sm font-semibold px-3 py-1.5 rounded-full mb-1"
                  style={{ backgroundColor: `${status.color}20`, color: status.color }}
                >
                  {status.percentage}%
                </span>
                <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                  of total orders
                </span>
              </div>
            </div>
            <div className="relative mb-4">
              <h3 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2">
                {status.count.toLocaleString()}
              </h3>
              {/* Progress bar showing the percentage visually */}
              <div className="w-full bg-gray-200 dark:bg-navy-light rounded-full h-2 mb-2">
                <div
                  className="h-2 rounded-full transition-all duration-500"
                  style={{
                    width: `${status.percentage}%`,
                    backgroundColor: status.color
                  }}
                ></div>
              </div>
              <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                {((status.count / totalOrders) * 100).toFixed(1)}% of {totalOrders.toLocaleString()} total
              </p>
            </div>
            <p className="text-base text-text-secondary-light dark:text-text-secondary-dark font-medium">{status.status}</p>
          </div>
        )
      })}
    </div>
  )
}
