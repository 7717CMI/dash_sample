import { TrafficSourcesChart } from '../components/ecommerce/TrafficSources'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area } from 'recharts'
import { useTheme } from '../context/ThemeContext'

const campaignPerformance = [
  { campaign: 'Summer Sale', spend: 45000, revenue: 245000, roas: 5.44 },
  { campaign: 'New Product Launch', spend: 32000, revenue: 189000, roas: 5.91 },
  { campaign: 'Flash Deal', spend: 15000, revenue: 89000, roas: 5.93 },
  { campaign: 'Holiday Promo', spend: 28000, revenue: 156000, roas: 5.57 },
  { campaign: 'Retargeting', spend: 12000, revenue: 78000, roas: 6.5 }
]

const emailMetrics = [
  { month: 'Jan', sent: 45230, opened: 13569, clicked: 2714, converted: 542 },
  { month: 'Feb', sent: 48950, opened: 14685, clicked: 2937, converted: 587 },
  { month: 'Mar', sent: 51200, opened: 15360, clicked: 3072, converted: 614 },
  { month: 'Apr', sent: 47800, opened: 14340, clicked: 2868, converted: 574 },
  { month: 'May', sent: 52600, opened: 15780, clicked: 3156, converted: 631 },
  { month: 'Jun', sent: 54100, opened: 16230, clicked: 3246, converted: 649 }
]

export function MarketingAnalysis() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0'
  const textColor = theme === 'dark' ? '#A0AEC0' : '#718096'

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2">
          Marketing Analysis
        </h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark">
          Marketing campaigns, traffic sources, and channel performance
        </p>
      </div>

      {/* Traffic Sources */}
      <div className="mb-8">
        <TrafficSourcesChart />
      </div>

      {/* Campaign Performance */}
      <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)] mb-8">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Campaign Performance</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={campaignPerformance}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} strokeOpacity={0.5} />
            <XAxis
              dataKey="campaign"
              stroke={textColor}
              fontSize={11}
              tickLine={false}
              axisLine={false}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis
              yAxisId="left"
              stroke={textColor}
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke={textColor}
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: theme === 'dark' ? 'rgba(26, 35, 50, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                color: theme === 'dark' ? '#FFFFFF' : '#2D3748'
              }}
              formatter={(value: number, name: string) => {
                if (name === 'roas') return [value.toFixed(2), 'ROAS']
                return [`$${value.toLocaleString()}`, name === 'spend' ? 'Spend' : 'Revenue']
              }}
            />
            <Bar yAxisId="left" dataKey="spend" fill="#ED8936" radius={[8, 8, 0, 0]} name="Spend" />
            <Bar yAxisId="left" dataKey="revenue" fill="#48BB78" radius={[8, 8, 0, 0]} name="Revenue" />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-5 gap-4">
          {campaignPerformance.map((campaign, index) => (
            <div key={index} className="text-center">
              <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mb-1">{campaign.campaign}</p>
              <p className="text-lg font-bold text-electric-blue">{campaign.roas.toFixed(2)}x</p>
              <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">ROAS</p>
            </div>
          ))}
        </div>
      </div>

      {/* Email Marketing Metrics */}
      <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)] mb-8">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Email Marketing Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={emailMetrics}>
            <defs>
              <linearGradient id="emailOpenGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0075FF" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#0075FF" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="emailClickGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4FD1C5" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#4FD1C5" stopOpacity={0.1} />
              </linearGradient>
            </defs>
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
            <Area
              type="monotone"
              dataKey="opened"
              stackId="1"
              stroke="#0075FF"
              fill="url(#emailOpenGradient)"
              name="Opened"
            />
            <Area
              type="monotone"
              dataKey="clicked"
              stackId="2"
              stroke="#4FD1C5"
              fill="url(#emailClickGradient)"
              name="Clicked"
            />
          </AreaChart>
        </ResponsiveContainer>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
              {((emailMetrics[emailMetrics.length - 1].opened / emailMetrics[emailMetrics.length - 1].sent) * 100).toFixed(1)}%
            </p>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Open Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
              {((emailMetrics[emailMetrics.length - 1].clicked / emailMetrics[emailMetrics.length - 1].opened) * 100).toFixed(1)}%
            </p>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Click Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
              {((emailMetrics[emailMetrics.length - 1].converted / emailMetrics[emailMetrics.length - 1].clicked) * 100).toFixed(1)}%
            </p>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Conversion Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-electric-blue">
              ${((emailMetrics[emailMetrics.length - 1].converted * 224.50).toLocaleString())}
            </p>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Email Revenue</p>
          </div>
        </div>
      </div>
    </div>
  )
}
