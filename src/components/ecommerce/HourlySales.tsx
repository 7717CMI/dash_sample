import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useTheme } from '../../context/ThemeContext'
import { hourlySales } from '../../data/ecommerceData'

export function HourlySalesChart() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0'
  const textColor = theme === 'dark' ? '#A0AEC0' : '#718096'

  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">Hourly Sales Pattern</h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Sales distribution throughout the day</p>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={hourlySales}>
          <defs>
            <linearGradient id="hourlyGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4FD1C5" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#4FD1C5" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} strokeOpacity={0.5} />
          <XAxis
            dataKey="hour"
            stroke={textColor}
            fontSize={11}
            tickLine={false}
            axisLine={false}
            interval={2}
          />
          <YAxis
            stroke={textColor}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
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
          <Area
            type="monotone"
            dataKey="sales"
            stroke="#4FD1C5"
            strokeWidth={2}
            fill="url(#hourlyGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
