import { conversionFunnel } from '../../data/ecommerceData'
import { ArrowDown } from 'lucide-react'

export function ConversionFunnelChart() {

  const maxCount = Math.max(...conversionFunnel.map(f => f.count))

  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1">Conversion Funnel</h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Customer journey from visit to purchase</p>
      </div>
      <div className="space-y-4">
        {conversionFunnel.map((stage, index) => {
          const width = (stage.count / maxCount) * 100
          const isLast = index === conversionFunnel.length - 1

          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                  {stage.stage}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-electric-blue">{stage.count.toLocaleString()}</span>
                  {!isLast && (
                    <span className="text-xs text-error font-medium">
                      -{conversionFunnel[index + 1].dropoff}%
                    </span>
                  )}
                </div>
              </div>
              <div className="relative">
                <div
                  className="h-12 rounded-lg transition-all duration-500 flex items-center justify-center"
                  style={{
                    width: `${width}%`,
                    background: `linear-gradient(90deg, ${index === 0 ? '#0075FF' : index === 4 ? '#48BB78' : '#4FD1C5'} 0%, ${index === 0 ? '#4FD1C5' : index === 4 ? '#48BB78' : '#0075FF'} 100%)`
                  }}
                >
                  <span className="text-white font-semibold text-sm">
                    {((stage.count / conversionFunnel[0].count) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
              {!isLast && (
                <div className="flex justify-center my-2">
                  <ArrowDown className="text-text-secondary-light dark:text-text-secondary-dark" size={16} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
