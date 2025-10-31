export interface RevenueData {
  date: string
  revenue: number
  orders: number
  customers: number
}

export interface ProductData {
  id: string
  name: string
  category: string
  sales: number
  revenue: number
  stock: number
  rating: number
  image: string
}

export interface CategoryData {
  name: string
  value: number
  color: string
}

export interface TrafficSource {
  source: string
  visitors: number
  conversions: number
  conversionRate: number
}

export interface OrderStatus {
  status: string
  count: number
  percentage: number
  color: string
}

export interface ConversionFunnel {
  stage: string
  count: number
  dropoff: number
}

export interface GeographicData {
  country: string
  sales: number
  percentage: number
}

export interface KPIMetric {
  title: string
  value: string
  change: number
  trend: 'up' | 'down'
  icon: string
  color: string
}

// Revenue data for last 30 days
export const revenueData: RevenueData[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date()
  date.setDate(date.getDate() - (29 - i))
  return {
    date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    revenue: Math.floor(Math.random() * 50000) + 80000,
    orders: Math.floor(Math.random() * 200) + 150,
    customers: Math.floor(Math.random() * 300) + 400
  }
})

// Top products data
export const topProducts: ProductData[] = [
  {
    id: '1',
    name: 'Wireless Headphones Pro',
    category: 'Electronics',
    sales: 1248,
    revenue: 149760,
    stock: 234,
    rating: 4.8,
    image: '🎧'
  },
  {
    id: '2',
    name: 'Smart Watch Series X',
    category: 'Electronics',
    sales: 982,
    revenue: 294600,
    stock: 156,
    rating: 4.9,
    image: '⌚'
  },
  {
    id: '3',
    name: 'Leather Backpack',
    category: 'Fashion',
    sales: 756,
    revenue: 113400,
    stock: 89,
    rating: 4.7,
    image: '🎒'
  },
  {
    id: '4',
    name: 'Running Shoes Elite',
    category: 'Sports',
    sales: 634,
    revenue: 95100,
    stock: 145,
    rating: 4.6,
    image: '👟'
  },
  {
    id: '5',
    name: 'Bluetooth Speaker',
    category: 'Electronics',
    sales: 542,
    revenue: 81300,
    stock: 200,
    rating: 4.5,
    image: '🔊'
  },
  {
    id: '6',
    name: 'Designer Sunglasses',
    category: 'Fashion',
    sales: 428,
    revenue: 85600,
    stock: 67,
    rating: 4.8,
    image: '🕶️'
  },
  {
    id: '7',
    name: 'Yoga Mat Premium',
    category: 'Sports',
    sales: 389,
    revenue: 31120,
    stock: 178,
    rating: 4.4,
    image: '🧘'
  },
  {
    id: '8',
    name: 'Wireless Charger',
    category: 'Electronics',
    sales: 312,
    revenue: 31200,
    stock: 245,
    rating: 4.3,
    image: '🔌'
  }
]

// Revenue by category
export const categoryData: CategoryData[] = [
  { name: 'Electronics', value: 45, color: '#0075FF' },
  { name: 'Fashion', value: 28, color: '#4FD1C5' },
  { name: 'Sports', value: 15, color: '#48BB78' },
  { name: 'Home & Living', value: 8, color: '#ED8936' },
  { name: 'Books', value: 4, color: '#9F7AEA' }
]

// Traffic sources
export const trafficSources: TrafficSource[] = [
  { source: 'Organic Search', visitors: 45230, conversions: 2845, conversionRate: 6.29 },
  { source: 'Direct', visitors: 32890, conversions: 2134, conversionRate: 6.49 },
  { source: 'Social Media', visitors: 28450, conversions: 1425, conversionRate: 5.01 },
  { source: 'Email Campaign', visitors: 15670, conversions: 1256, conversionRate: 8.01 },
  { source: 'Paid Ads', visitors: 22980, conversions: 1723, conversionRate: 7.5 },
  { source: 'Referrals', visitors: 12450, conversions: 623, conversionRate: 5.0 }
]

// Order status breakdown
export const orderStatuses: OrderStatus[] = [
  { status: 'Delivered', count: 8456, percentage: 68, color: '#48BB78' },
  { status: 'Processing', count: 2134, percentage: 17, color: '#0075FF' },
  { status: 'Shipped', count: 1456, percentage: 12, color: '#4FD1C5' },
  { status: 'Pending', count: 354, percentage: 3, color: '#ED8936' }
]

// Conversion funnel
export const conversionFunnel: ConversionFunnel[] = [
  { stage: 'Visitors', count: 157670, dropoff: 0 },
  { stage: 'Product Views', count: 89450, dropoff: 43 },
  { stage: 'Add to Cart', count: 32450, dropoff: 64 },
  { stage: 'Checkout', count: 12450, dropoff: 62 },
  { stage: 'Purchases', count: 9980, dropoff: 20 }
]

// Geographic sales data
export const geographicData: GeographicData[] = [
  { country: 'United States', sales: 2450000, percentage: 42 },
  { country: 'United Kingdom', sales: 1245000, percentage: 21 },
  { country: 'Canada', sales: 890000, percentage: 15 },
  { country: 'Australia', sales: 678000, percentage: 12 },
  { country: 'Germany', sales: 456000, percentage: 8 },
  { country: 'Others', sales: 123000, percentage: 2 }
]

// Main KPI metrics
export const kpiMetrics: KPIMetric[] = [
  {
    title: 'Total Revenue',
    value: '$2.8M',
    change: 24.5,
    trend: 'up',
    icon: 'dollar-sign',
    color: '#0075FF'
  },
  {
    title: 'Total Orders',
    value: '12,450',
    change: 18.2,
    trend: 'up',
    icon: 'shopping-cart',
    color: '#4FD1C5'
  },
  {
    title: 'Active Customers',
    value: '8,934',
    change: 12.8,
    trend: 'up',
    icon: 'users',
    color: '#48BB78'
  },
  {
    title: 'Conversion Rate',
    value: '6.32%',
    change: -2.1,
    trend: 'down',
    icon: 'trending-up',
    color: '#ED8936'
  },
  {
    title: 'Avg Order Value',
    value: '$224.50',
    change: 8.7,
    trend: 'up',
    icon: 'credit-card',
    color: '#9F7AEA'
  },
  {
    title: 'Customer Retention',
    value: '87.3%',
    change: 5.4,
    trend: 'up',
    icon: 'repeat',
    color: '#F56565'
  }
]

// Monthly revenue comparison (last 12 months)
export const monthlyRevenue = [
  { month: 'Jan', thisYear: 1850000, lastYear: 1620000 },
  { month: 'Feb', thisYear: 2100000, lastYear: 1780000 },
  { month: 'Mar', thisYear: 2350000, lastYear: 1950000 },
  { month: 'Apr', thisYear: 2450000, lastYear: 2050000 },
  { month: 'May', thisYear: 2680000, lastYear: 2200000 },
  { month: 'Jun', thisYear: 2800000, lastYear: 2350000 },
  { month: 'Jul', thisYear: 2650000, lastYear: 2250000 },
  { month: 'Aug', thisYear: 2720000, lastYear: 2400000 },
  { month: 'Sep', thisYear: 2850000, lastYear: 2500000 },
  { month: 'Oct', thisYear: 2950000, lastYear: 2650000 },
  { month: 'Nov', thisYear: 3100000, lastYear: 2800000 },
  { month: 'Dec', thisYear: 3200000, lastYear: 2950000 }
]

// Hourly sales pattern (24 hours)
export const hourlySales = Array.from({ length: 24 }, (_, i) => ({
  hour: i.toString().padStart(2, '0') + ':00',
  sales: Math.floor(Math.random() * 5000) + (i >= 9 && i <= 17 ? 8000 : 2000)
}))

