import { CategoryPieChart, TopProductsChart } from '../components/ecommerce/CategoryChart'
import { ProductsTable } from '../components/ecommerce/ProductsTable'
import { ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from 'recharts'
import { useTheme } from '../context/ThemeContext'

const productPerformance = [
  { month: 'Jan', units: 450, revenue: 67500 },
  { month: 'Feb', units: 520, revenue: 78000 },
  { month: 'Mar', units: 480, revenue: 72000 },
  { month: 'Apr', units: 610, revenue: 91500 },
  { month: 'May', units: 580, revenue: 87000 },
  { month: 'Jun', units: 650, revenue: 97500 }
]

const stockLevels = [
  { product: 'Wireless Headphones Pro', stock: 234, reorder: 50, status: 'Good' },
  { product: 'Smart Watch Series X', stock: 156, reorder: 100, status: 'Medium' },
  { product: 'Leather Backpack', stock: 89, reorder: 50, status: 'Low' },
  { product: 'Running Shoes Elite', stock: 145, reorder: 75, status: 'Good' },
  { product: 'Bluetooth Speaker', stock: 200, reorder: 100, status: 'Good' }
]

export function ProductAnalysis() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0'
  const textColor = theme === 'dark' ? '#A0AEC0' : '#718096'

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2">
          Product Analysis
        </h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark">
          Product performance, category distribution, and inventory insights
        </p>
      </div>

      {/* Category and Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <CategoryPieChart />
        <TopProductsChart />
      </div>

      {/* Product Performance Trend */}
      <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)] mb-8">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Product Performance Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={productPerformance}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} strokeOpacity={0.5} />
            <XAxis
              dataKey="month"
              stroke={textColor}
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="left"
              stroke={textColor}
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke={textColor}
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: theme === 'dark' ? 'rgba(26, 35, 50, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                color: theme === 'dark' ? '#FFFFFF' : '#2D3748'
              }}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="units"
              stroke="#0075FF"
              strokeWidth={3}
              dot={false}
              name="Units Sold"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="revenue"
              stroke="#4FD1C5"
              strokeWidth={3}
              dot={false}
              name="Revenue"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top Products Table */}
      <div className="mb-8">
        <ProductsTable />
      </div>

      {/* Stock Levels */}
      <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Inventory Stock Levels</h3>
        <div className="space-y-4">
          {stockLevels.map((item, index) => {
            const stockPercentage = (item.stock / (item.stock + item.reorder)) * 100
            const statusColor = item.status === 'Good' ? '#48BB78' : item.status === 'Medium' ? '#ED8936' : '#F56565'
            return (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                    {item.product}
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                      {item.stock} units
                    </span>
                    <span
                      className="text-xs font-semibold px-2 py-1 rounded-full"
                      style={{ backgroundColor: `${statusColor}20`, color: statusColor }}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-navy-light rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${stockPercentage}%`,
                      backgroundColor: statusColor
                    }}
                  ></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
