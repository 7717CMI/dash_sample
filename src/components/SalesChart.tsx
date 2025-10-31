import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { salesData, barChartData } from '../data/dashboardData'
import { useTheme } from '../context/ThemeContext'

export function SalesAreaChart() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0'
  const textColor = theme === 'dark' ? '#A0AEC0' : '#718096'
  
  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">Sales overview</h3>
        <p className="text-sm text-success">+30% this month</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={salesData}>
          <defs>
            <linearGradient id="colorSeries1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0075FF" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#0075FF" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorSeries2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0075FF" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#0075FF" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorSeries3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0075FF" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#0075FF" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} strokeOpacity={0.5} horizontal={true} vertical={false} />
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
            domain={[0, 500]}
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
          <Area
            type="monotone"
            dataKey="series3"
            stackId="1"
            stroke="none"
            fill="url(#colorSeries3)"
          />
          <Area
            type="monotone"
            dataKey="series2"
            stackId="1"
            stroke="none"
            fill="url(#colorSeries2)"
          />
          <Area
            type="monotone"
            dataKey="series1"
            stackId="1"
            stroke="#0075FF"
            strokeWidth={2}
            fill="url(#colorSeries1)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SalesBarChart() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0'
  const textColor = theme === 'dark' ? '#A0AEC0' : '#718096'
  
  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={barChartData}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} strokeOpacity={0.5} horizontal={true} vertical={false} />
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
            hide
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
          <Bar
            dataKey="value"
            fill="#0075FF"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
