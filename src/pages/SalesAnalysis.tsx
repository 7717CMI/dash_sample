import { RevenueTrendChart, MonthlyComparisonChart } from '../components/ecommerce/RevenueChart'
import { HourlySalesChart } from '../components/ecommerce/HourlySales'
import { GeographicSalesChart } from '../components/ecommerce/GeographicChart'
import { OrderStatusCards } from '../components/ecommerce/OrderStatus'
import { ConversionFunnelChart } from '../components/ecommerce/ConversionFunnel'

export function SalesAnalysis() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2">
          Sales Analysis
        </h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark">
          Deep dive into sales performance, trends, and geographic distribution
        </p>
      </div>

      {/* Order Status Overview */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Order Status Overview</h2>
        <OrderStatusCards />
      </div>

      {/* Revenue Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <RevenueTrendChart />
        <MonthlyComparisonChart />
      </div>

      {/* Conversion and Hourly Sales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ConversionFunnelChart />
        <HourlySalesChart />
      </div>

      {/* Geographic Sales */}
      <div className="mb-8">
        <GeographicSalesChart />
      </div>
    </div>
  )
}

