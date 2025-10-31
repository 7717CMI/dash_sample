import { MoreVertical } from 'lucide-react'

export function ReferralCard() {
  const percentage = 85
  const radius = 50
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)] h-full">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">Referral Tracking</h3>
        </div>
        <button className="text-text-secondary-light dark:text-text-secondary-dark hover:text-electric-blue">
          <MoreVertical size={20} />
        </button>
      </div>
      <div className="space-y-4 mb-6">
        <div>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-1">Invited</p>
          <p className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">145 people</p>
        </div>
        <div>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-1">Bonus</p>
          <p className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">1,465</p>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center">
        <div className="relative">
          <svg width="140" height="140" className="transform -rotate-90">
            <circle
              cx="70"
              cy="70"
              r={radius}
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              className="text-gray-200 dark:text-navy-light"
            />
            <circle
              cx="70"
              cy="70"
              r={radius}
              stroke="#4FD1C5"
              strokeWidth="10"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-text-primary-light dark:text-text-primary-dark">9.3</span>
            <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">Total Score</span>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Safety</p>
        </div>
      </div>
    </div>
  )
}
