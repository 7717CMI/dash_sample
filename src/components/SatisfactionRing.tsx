export function SatisfactionRing() {
  const percentage = 95
  const radius = 60
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)] h-full">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">Satisfaction Rate</h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">From all projects</p>
      </div>
      <div className="flex flex-col items-center justify-center py-6">
        <div className="relative">
          <svg width="160" height="160" className="transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              className="text-gray-200 dark:text-navy-light"
            />
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="url(#gradient)"
              strokeWidth="12"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0075FF" />
                <stop offset="100%" stopColor="#4FD1C5" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark">{percentage}%</span>
          </div>
        </div>
        <div className="mt-6 w-full flex justify-between items-center">
          <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">0%</span>
          <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">100%</span>
        </div>
        <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-2">Based on likes</p>
      </div>
    </div>
  )
}
