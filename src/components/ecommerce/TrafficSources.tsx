import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { useTheme } from '../../context/ThemeContext'
import { trafficSources } from '../../data/ecommerceData'
import { TrendingUp } from 'lucide-react'

export function TrafficSourcesChart() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0'
  const textColor = theme === 'dark' ? '#A0AEC0' : '#718096'

  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">Traffic Sources</h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Visitors and conversion rates by source</p>
      </div>
      <div className="space-y-4 mb-6">
        {trafficSources.map((source, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                  {source.source}
                </span>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                    {source.visitors.toLocaleString()} visitors
                  </span>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="text-success" size={14} />
                    <span className="text-sm font-semibold text-success">{source.conversionRate.toFixed(2)}%</span>
                  </div>
                </div>
              </div>
              <div className="w-full bg-gray-200 dark:bg-navy-light rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-electric-blue to-cyan-accent h-2 rounded-full transition-all"
                  style={{ width: `${(source.visitors / 50000) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={trafficSources}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} strokeOpacity={0.5} horizontal={true} vertical={false} />
          <XAxis
            dataKey="source"
            stroke={textColor}
            fontSize={10}
            tickLine={false}
            axisLine={false}
            angle={-45}
            textAnchor="end"
            height={80}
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
          />
          <Bar dataKey="conversions" fill="#4FD1C5" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
