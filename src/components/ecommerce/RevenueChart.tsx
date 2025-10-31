import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useTheme } from '../../context/ThemeContext'
import { revenueData, monthlyRevenue } from '../../data/ecommerceData'

export function RevenueTrendChart() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0'
  const textColor = theme === 'dark' ? '#A0AEC0' : '#718096'

  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-8 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="mb-8">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2">Revenue Trend</h3>
        <p className="text-base text-text-secondary-light dark:text-text-secondary-dark">Last 30 days revenue overview</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={revenueData}>
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0075FF" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#0075FF" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} strokeOpacity={0.5} />
          <XAxis
            dataKey="date"
            stroke={textColor}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            interval={4}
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
            formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#0075FF"
            strokeWidth={3}
            fill="url(#revenueGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function MonthlyComparisonChart() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0'
  const textColor = theme === 'dark' ? '#A0AEC0' : '#718096'

  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-8 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="mb-8">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2">Year-over-Year Comparison</h3>
        <p className="text-base text-text-secondary-light dark:text-text-secondary-dark">Monthly revenue comparison</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={monthlyRevenue}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} strokeOpacity={0.5} />
          <XAxis
            dataKey="month"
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
            tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: theme === 'dark' ? 'rgba(26, 35, 50, 0.95)' : 'rgba(255, 255, 255, 0.95)',
              border: 'none',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              color: theme === 'dark' ? '#FFFFFF' : '#2D3748'
            }}
            formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
          />
          <Legend
            wrapperStyle={{ color: textColor, fontSize: '12px' }}
          />
          <Line
            type="monotone"
            dataKey="thisYear"
            stroke="#0075FF"
            strokeWidth={3}
            dot={false}
            name="This Year"
          />
          <Line
            type="monotone"
            dataKey="lastYear"
            stroke="#4FD1C5"
            strokeWidth={3}
            strokeDasharray="5 5"
            dot={false}
            name="Last Year"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
