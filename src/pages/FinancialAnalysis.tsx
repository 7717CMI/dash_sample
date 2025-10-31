import { ResponsiveContainer, AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts'
import { useTheme } from '../context/ThemeContext'
import { DollarSign, TrendingUp, TrendingDown, Wallet, CreditCard, Receipt } from 'lucide-react'

const monthlyProfit = [
  { month: 'Jan', revenue: 1850000, expenses: 1250000, profit: 600000 },
  { month: 'Feb', revenue: 2100000, expenses: 1380000, profit: 720000 },
  { month: 'Mar', revenue: 2350000, expenses: 1520000, profit: 830000 },
  { month: 'Apr', revenue: 2450000, expenses: 1580000, profit: 870000 },
  { month: 'May', revenue: 2680000, expenses: 1680000, profit: 1000000 },
  { month: 'Jun', revenue: 2800000, expenses: 1750000, profit: 1050000 }
]

const expenseCategories = [
  { category: 'Marketing', amount: 245000, percentage: 35, color: '#0075FF' },
  { category: 'Operations', amount: 189000, percentage: 27, color: '#4FD1C5' },
  { category: 'Salaries', amount: 156000, percentage: 22, color: '#48BB78' },
  { category: 'Technology', amount: 89000, percentage: 13, color: '#ED8936' },
  { category: 'Other', amount: 21000, percentage: 3, color: '#9F7AEA' }
]

const paymentMethods = [
  { method: 'Credit Card', transactions: 8456, amount: 1896800, percentage: 68 },
  { method: 'PayPal', transactions: 2345, amount: 526480, percentage: 19 },
  { method: 'Bank Transfer', transactions: 1234, amount: 276990, percentage: 10 },
  { method: 'Other', transactions: 415, amount: 93170, percentage: 3 }
]

const cashFlow = [
  { period: 'Q1', inflow: 6300000, outflow: 4150000, net: 2150000 },
  { period: 'Q2', inflow: 7930000, outflow: 5010000, net: 2920000 },
  { period: 'Q3', inflow: 8520000, outflow: 5240000, net: 3280000 },
  { period: 'Q4', inflow: 9250000, outflow: 5420000, net: 3830000 }
]

export function FinancialAnalysis() {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0'
  const textColor = theme === 'dark' ? '#A0AEC0' : '#718096'

  const totalRevenue = monthlyProfit.reduce((sum, item) => sum + item.revenue, 0)
  const totalExpenses = monthlyProfit.reduce((sum, item) => sum + item.expenses, 0)
  const totalProfit = totalRevenue - totalExpenses
  const profitMargin = ((totalProfit / totalRevenue) * 100).toFixed(1)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2">
          Financial Analysis
        </h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark">
          Revenue, expenses, profit margins, and financial performance metrics
        </p>
      </div>

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <DollarSign className="text-electric-blue" size={24} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">
            ${(totalRevenue / 1000000).toFixed(2)}M
          </h3>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Total Revenue</p>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="text-success" size={16} />
            <span className="text-sm text-success font-semibold">+18.5%</span>
          </div>
        </div>

        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
              <Receipt className="text-red-500" size={24} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">
            ${(totalExpenses / 1000000).toFixed(2)}M
          </h3>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Total Expenses</p>
          <div className="flex items-center gap-1 mt-2">
            <TrendingDown className="text-error" size={16} />
            <span className="text-sm text-error font-semibold">-3.2%</span>
          </div>
        </div>

        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-success" size={24} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">
            ${(totalProfit / 1000000).toFixed(2)}M
          </h3>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Net Profit</p>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="text-success" size={16} />
            <span className="text-sm text-success font-semibold">+24.8%</span>
          </div>
        </div>

        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
              <Wallet className="text-purple-500" size={24} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">
            {profitMargin}%
          </h3>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Profit Margin</p>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="text-success" size={16} />
            <span className="text-sm text-success font-semibold">+2.1%</span>
          </div>
        </div>
      </div>

      {/* Revenue vs Expenses Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyProfit}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0075FF" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#0075FF" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F56565" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#F56565" stopOpacity={0.1} />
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
                formatter={(value: number) => `$${(value / 1000000).toFixed(2)}M`}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#0075FF"
                strokeWidth={2}
                fill="url(#revenueGradient)"
                name="Revenue"
              />
              <Area
                type="monotone"
                dataKey="expenses"
                stroke="#F56565"
                strokeWidth={2}
                fill="url(#expenseGradient)"
                name="Expenses"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Profit Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyProfit}>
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
                formatter={(value: number) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Line
                type="monotone"
                dataKey="profit"
                stroke="#48BB78"
                strokeWidth={3}
                dot={{ fill: '#48BB78', r: 4 }}
                name="Profit"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Expense Categories and Payment Methods */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Expense Categories</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={expenseCategories}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, percentage }) => `${category}: ${percentage}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="percentage"
              >
                {expenseCategories.map((entry, index) => (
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
                formatter={(_value: number, _name: string, props: any) => [
                  `$${props.payload.amount.toLocaleString()}`,
                  props.payload.category
                ]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-3">
            {expenseCategories.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: category.color }}
                  ></div>
                  <span className="text-sm text-text-primary-light dark:text-text-primary-dark">{category.category}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-text-primary-light dark:text-text-primary-dark">
                    ${category.amount.toLocaleString()}
                  </span>
                  <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark w-12 text-right">
                    {category.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
          <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Payment Methods</h3>
          <div className="space-y-4 mb-6">
            {paymentMethods.map((method, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <CreditCard className="text-electric-blue" size={18} />
                    <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                      {method.method}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                      {method.transactions.toLocaleString()} transactions
                    </span>
                    <span className="text-sm font-semibold text-electric-blue">{method.percentage}%</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-navy-light rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-electric-blue to-cyan-accent h-3 rounded-full transition-all"
                    style={{ width: `${method.percentage}%` }}
                  ></div>
                </div>
                <div className="mt-1">
                  <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                    ${(method.amount / 1000000).toFixed(2)}M
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cash Flow */}
      <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">Quarterly Cash Flow</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={cashFlow}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} strokeOpacity={0.5} />
            <XAxis
              dataKey="period"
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
              formatter={(value: number) => `$${(value / 1000000).toFixed(2)}M`}
            />
            <Bar dataKey="inflow" fill="#48BB78" radius={[8, 8, 0, 0]} name="Inflow" />
            <Bar dataKey="outflow" fill="#F56565" radius={[8, 8, 0, 0]} name="Outflow" />
            <Bar dataKey="net" fill="#0075FF" radius={[8, 8, 0, 0]} name="Net" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
