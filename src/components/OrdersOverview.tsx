import { orders } from '../data/dashboardData'

export function OrdersOverview() {
  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">Orders overview</h3>
        <p className="text-sm text-success">+30% this month</p>
      </div>
      <div className="space-y-6">
        {orders.map((order, index) => (
          <div key={index} className="flex items-start gap-4">
            <div className={`w-2 h-2 rounded-full ${order.color} mt-2 flex-shrink-0`}></div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-1">
                <div>
                  <p className="font-semibold text-text-primary-light dark:text-text-primary-dark">
                    {order.amount}, {order.description}
                  </p>
                  <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">
                    {order.date} {order.time}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
