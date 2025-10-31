import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import { useTheme } from '../../context/ThemeContext'
import { categoryData, topProducts } from '../../data/ecommerceData'

export function CategoryPieChart() {
  const { theme } = useTheme()

  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">Revenue by Category</h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Distribution across product categories</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={categoryData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {categoryData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: theme === 'dark' ? 'rgba(55, 65, 81, 0.98)' : 'rgba(255, 255, 255, 0.98)',
              border: theme === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.1)',
              borderRadius: '8px',
              boxShadow: theme === 'dark' ? '0 4px 20px rgba(0, 0, 0, 0.5)' : '0 4px 12px rgba(0, 0, 0, 0.15)',
              color: theme === 'dark' ? '#F3F4F6' : '#1F2937',
              padding: '10px 14px',
              fontSize: '13px',
              fontWeight: '500'
            }}
            itemStyle={{
              color: theme === 'dark' ? '#F3F4F6' : '#1F2937'
            }}
            formatter={(value: number) => `${value}%`}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export function TopProductsChart() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0'
  const textColor = theme === 'dark' ? '#A0AEC0' : '#718096'
  const top5Products = topProducts.slice(0, 5)

  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">Top 5 Products</h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Best performing products by sales</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={top5Products} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} strokeOpacity={0.5} horizontal={true} vertical={false} />
          <XAxis
            type="number"
            stroke={textColor}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
          />
          <YAxis
            type="category"
            dataKey="name"
            stroke={textColor}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            width={120}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: theme === 'dark' ? 'rgba(26, 35, 50, 0.95)' : 'rgba(255, 255, 255, 0.95)',
              border: 'none',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              color: theme === 'dark' ? '#FFFFFF' : '#2D3748'
            }}
            formatter={(value: number) => [value.toLocaleString(), 'Sales']}
          />
          <Bar dataKey="sales" fill="#0075FF" radius={[0, 8, 8, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
