import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useTheme } from '../../context/ThemeContext'
import { geographicData } from '../../data/ecommerceData'

export function GeographicSalesChart() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0'
  const textColor = theme === 'dark' ? '#A0AEC0' : '#718096'

  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">Sales by Region</h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Geographic distribution of sales</p>
      </div>
      <div className="space-y-4 mb-6">
        {geographicData.map((region, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                {region.country}
              </span>
              <div className="flex items-center gap-4">
                <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                  ${(region.sales / 1000000).toFixed(2)}M
                </span>
                <span className="text-sm font-semibold text-electric-blue">{region.percentage}%</span>
              </div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-navy-light rounded-full h-3">
              <div
                className="bg-gradient-to-r from-electric-blue to-cyan-accent h-3 rounded-full transition-all"
                style={{ width: `${region.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={geographicData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} strokeOpacity={0.5} horizontal={true} vertical={false} />
          <XAxis
            type="number"
            stroke={textColor}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`}
          />
          <YAxis
            type="category"
            dataKey="country"
            stroke={textColor}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            width={100}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: theme === 'dark' ? 'rgba(26, 35, 50, 0.95)' : 'rgba(255, 255, 255, 0.95)',
              border: 'none',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              color: theme === 'dark' ? '#FFFFFF' : '#2D3748'
            }}
            formatter={(value: number) => [`$${value.toLocaleString()}`, 'Sales']}
          />
          <Bar dataKey="sales" fill="#0075FF" radius={[0, 8, 8, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
