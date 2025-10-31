import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts'
import { useTheme } from '../context/ThemeContext'

const customerSegments = [
  { name: 'VIP', value: 2450, color: '#0075FF' },
  { name: 'Regular', value: 5230, color: '#4FD1C5' },
  { name: 'New', value: 1254, color: '#48BB78' }
]

const customerAgeGroups = [
  { age: '18-24', customers: 1240, percentage: 14 },
  { age: '25-34', customers: 3450, percentage: 39 },
  { age: '35-44', customers: 2560, percentage: 29 },
  { age: '45-54', customers: 1230, percentage: 14 },
  { age: '55+', customers: 354, percentage: 4 }
]

const customerLifetimeValue = [
  { segment: 'VIP', ltv: 12450, avgOrder: 450, orders: 28 },
  { segment: 'Regular', ltv: 3450, avgOrder: 150, orders: 23 },
  { segment: 'New', ltv: 890, avgOrder: 120, orders: 7 }
]

export function CustomerAnalysis() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0'
  const textColor = theme === 'dark' ? '#A0AEC0' : '#718096'

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2">
          Customer Analysis
        </h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark">
          Insights into customer segments, demographics, and lifetime value
        </p>
      </div>

      {/* Customer Segments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Customer Segments</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={customerSegments}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value, percent }) => `${name}: ${value.toLocaleString()} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {customerSegments.map((entry, index) => (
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
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Age Distribution</h3>
          <div className="space-y-4">
            {customerAgeGroups.map((group, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                    {group.age} years
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                      {group.customers.toLocaleString()} customers
                    </span>
                    <span className="text-sm font-semibold text-electric-blue">{group.percentage}%</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-navy-light rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-electric-blue to-cyan-accent h-3 rounded-full transition-all"
                    style={{ width: `${group.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Customer Lifetime Value */}
      <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)] mb-8">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Customer Lifetime Value</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={customerLifetimeValue}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} strokeOpacity={0.5} />
            <XAxis
              dataKey="segment"
              stroke={textColor}
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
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
            <Bar dataKey="ltv" fill="#0075FF" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Customer Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-2">Total Customers</p>
          <h3 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark">8,934</h3>
          <p className="text-sm text-success mt-2">+12.8% from last month</p>
        </div>
        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-2">Avg Order Value</p>
          <h3 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark">$224.50</h3>
          <p className="text-sm text-success mt-2">+8.7% from last month</p>
        </div>
        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-2">Retention Rate</p>
          <h3 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark">87.3%</h3>
          <p className="text-sm text-success mt-2">+5.4% from last month</p>
        </div>
      </div>
    </div>
  )
}
