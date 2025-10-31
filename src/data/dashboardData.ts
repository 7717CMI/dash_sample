export interface KPIData {
  title: string
  value: string
  change: number
  icon: string
}

export interface SalesData {
  month: string
  series1: number
  series2: number
  series3: number
}

export interface BarChartData {
  month: string
  value: number
}

export interface Project {
  company: string
  members: number
  budget: string
  completion: number
}

export interface Order {
  amount: string
  description: string
  date: string
  time: string
  color: string
}

export const kpiData: KPIData[] = [
  {
    title: "Today's Money",
    value: "$53,000",
    change: 55,
    icon: "wallet"
  },
  {
    title: "Today's Users",
    value: "2,300",
    change: 3,
    icon: "users"
  },
  {
    title: "New Clients",
    value: "+3,052",
    change: -2,
    icon: "user-plus"
  },
  {
    title: "Total Sales",
    value: "$173,000",
    change: 5,
    icon: "shopping-cart"
  }
]

export const salesData: SalesData[] = [
  { month: "Jan", series1: 200, series2: 180, series3: 160 },
  { month: "Feb", series1: 220, series2: 200, series3: 180 },
  { month: "Mar", series1: 250, series2: 230, series3: 210 },
  { month: "Apr", series1: 280, series2: 260, series3: 240 },
  { month: "May", series1: 320, series2: 300, series3: 280 },
  { month: "Jun", series1: 350, series2: 330, series3: 310 },
  { month: "Jul", series1: 380, series2: 360, series3: 340 },
  { month: "Aug", series1: 400, series2: 380, series3: 360 },
  { month: "Sep", series1: 420, series2: 400, series3: 380 },
  { month: "Oct", series1: 440, series2: 420, series3: 400 },
  { month: "Nov", series1: 450, series2: 430, series3: 410 },
  { month: "Dec", series1: 470, series2: 450, series3: 430 }
]

export const barChartData: BarChartData[] = [
  { month: "Jan", value: 320 },
  { month: "Feb", value: 280 },
  { month: "Mar", value: 350 },
  { month: "Apr", value: 290 },
  { month: "May", value: 420 },
  { month: "Jun", value: 380 },
  { month: "Jul", value: 450 },
  { month: "Aug", value: 400 },
  { month: "Sep", value: 480 },
  { month: "Oct", value: 420 },
  { month: "Nov", value: 500 },
  { month: "Dec", value: 470 }
]

export const projects: Project[] = [
  { company: "Chakra Soft UI Version", members: 4, budget: "$14,000", completion: 40 },
  { company: "Add Progress Track", members: 3, budget: "$3,000", completion: 10 },
  { company: "Fix Platform Errors", members: 1, budget: "Not set", completion: 100 },
  { company: "Launch our Mobile App", members: 5, budget: "$32,000", completion: 80 },
  { company: "Add the New Pricing Page", members: 2, budget: "$400", completion: 25 },
  { company: "Redesign New Online Shop", members: 4, budget: "$7,600", completion: 40 }
]

export const orders: Order[] = [
  { amount: "$2400", description: "Design changes", date: "22 DEC", time: "7:20 PM", color: "bg-green-500" },
  { amount: "$1900", description: "Network maintenance", date: "21 DEC", time: "10:00 PM", color: "bg-blue-500" },
  { amount: "$3100", description: "New order #42381", date: "21 DEC", time: "2:40 AM", color: "bg-purple-500" },
  { amount: "$1700", description: "Server payments for April", date: "20 DEC", time: "11:40 AM", color: "bg-yellow-500" },
  { amount: "$2800", description: "Product updates", date: "19 DEC", time: "5:30 PM", color: "bg-pink-500" }
]

export const activeUsers = {
  users: 32984,
  clicks: 2420000,
  sales: 2400,
  items: 320
}

export const userName = "Mark Johnson"
