import { Star, TrendingUp } from 'lucide-react'
import { topProducts } from '../../data/ecommerceData'

export function ProductsTable() {
  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">Top Selling Products</h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Best performing products this month</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-navy-light">
              <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Product
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Category
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Sales
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Revenue
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Stock
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Rating
              </th>
            </tr>
          </thead>
          <tbody>
            {topProducts.map((product, index) => (
              <tr
                key={index}
                className="border-b border-gray-100 dark:border-navy-light/50 hover:bg-gray-50 dark:hover:bg-navy-light/30 transition-colors"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-electric-blue to-cyan-accent rounded-lg flex items-center justify-center text-xl">
                      {product.image}
                    </div>
                    <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                      {product.name}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-xs px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-electric-blue font-medium">
                    {product.category}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-text-primary-light dark:text-text-primary-dark">
                      {product.sales.toLocaleString()}
                    </span>
                    <TrendingUp className="text-success" size={14} />
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm font-semibold text-text-primary-light dark:text-text-primary-dark">
                    ${product.revenue.toLocaleString()}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span
                    className={`text-sm font-medium ${
                      product.stock > 100 ? 'text-success' : product.stock > 50 ? 'text-yellow-500' : 'text-error'
                    }`}
                  >
                    {product.stock}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-1">
                    <Star className="text-yellow-500 fill-yellow-500" size={14} />
                    <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                      {product.rating}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
