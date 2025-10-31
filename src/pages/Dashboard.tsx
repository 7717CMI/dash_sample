import { motion } from 'framer-motion'
import { EcommerceKPICard } from '../components/ecommerce/KPICard'
import { RevenueTrendChart, MonthlyComparisonChart } from '../components/ecommerce/RevenueChart'
import { CategoryPieChart, TopProductsChart } from '../components/ecommerce/CategoryChart'
import { TrafficSourcesChart } from '../components/ecommerce/TrafficSources'
import { ConversionFunnelChart } from '../components/ecommerce/ConversionFunnel'
import { OrderStatusCards } from '../components/ecommerce/OrderStatus'
import { GeographicSalesChart } from '../components/ecommerce/GeographicChart'
import { ProductsTable } from '../components/ecommerce/ProductsTable'
import { HourlySalesChart } from '../components/ecommerce/HourlySales'
import { ScrollReveal } from '../components/ScrollReveal'
import { kpiMetrics } from '../data/ecommerceData'

export function Dashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Section */}
      <ScrollReveal direction="down" delay={0.1}>
        <motion.div variants={itemVariants} className="mb-10">
          <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2">
            E-Commerce Analytics Dashboard
          </h1>
          <p className="text-lg text-text-secondary-light dark:text-text-secondary-dark">
            Comprehensive overview of your online store performance
          </p>
        </motion.div>
      </ScrollReveal>

      {/* Row 1: KPI Cards - 6 metrics in 2 rows */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {kpiMetrics.map((metric, index) => (
          <ScrollReveal key={index} delay={index * 0.1} direction="up">
            <EcommerceKPICard metric={metric} index={index} />
          </ScrollReveal>
        ))}
      </div>

      {/* Row 2: Revenue Charts */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <ScrollReveal delay={0.2} direction="left">
          <RevenueTrendChart />
        </ScrollReveal>
        <ScrollReveal delay={0.3} direction="right">
          <MonthlyComparisonChart />
        </ScrollReveal>
      </motion.div>

      {/* Row 3: Order Status */}
      <ScrollReveal delay={0.4} direction="up">
        <motion.div variants={itemVariants} className="mb-12">
          <h2 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark mb-8">Order Management</h2>
          <OrderStatusCards />
        </motion.div>
      </ScrollReveal>

      {/* Row 4: Conversion Funnel and Hourly Sales */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <ScrollReveal delay={0.5} direction="left">
          <ConversionFunnelChart />
        </ScrollReveal>
        <ScrollReveal delay={0.6} direction="right">
          <HourlySalesChart />
        </ScrollReveal>
      </motion.div>

      {/* Row 5: Category and Top Products */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <ScrollReveal delay={0.7} direction="left">
          <CategoryPieChart />
        </ScrollReveal>
        <ScrollReveal delay={0.8} direction="right">
          <TopProductsChart />
        </ScrollReveal>
      </motion.div>

      {/* Row 6: Traffic Sources and Geographic Sales */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <ScrollReveal delay={0.9} direction="left">
          <TrafficSourcesChart />
        </ScrollReveal>
        <ScrollReveal delay={1.0} direction="right">
          <GeographicSalesChart />
        </ScrollReveal>
      </motion.div>

      {/* Row 7: Products Table */}
      <ScrollReveal delay={1.1} direction="up">
        <motion.div variants={itemVariants} className="mb-8">
          <ProductsTable />
        </motion.div>
      </ScrollReveal>
    </motion.div>
  )
}
