import { MoreVertical } from 'lucide-react'
import { projects } from '../data/dashboardData'

export function ProjectsTable() {
  return (
    <div className="bg-white dark:bg-navy-card rounded-xl p-6 shadow-sm dark:shadow-[0_4px_20px_rgba(0,117,255,0.15)]">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">Projects</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 bg-success rounded-full"></span>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">30 done this month</p>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-navy-light">
              <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Companies
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Members
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Budget
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Completion
              </th>
              <th className="text-left py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project, index) => (
              <tr key={index} className="border-b border-gray-100 dark:border-navy-light/50 hover:bg-gray-50 dark:hover:bg-navy-light/30 transition-colors">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-electric-blue to-cyan-accent rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{project.company.charAt(0)}</span>
                    </div>
                    <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                      {project.company}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex -space-x-2">
                    {Array.from({ length: project.members }).map((_, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border-2 border-white dark:border-navy-card bg-gradient-to-br from-electric-blue to-cyan-accent flex items-center justify-center"
                      >
                        <span className="text-white text-xs font-bold">{i + 1}</span>
                      </div>
                    ))}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-text-primary-light dark:text-text-primary-dark font-medium">
                    {project.budget}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-200 dark:bg-navy-light rounded-full h-2 max-w-[100px]">
                      <div
                        className="bg-electric-blue h-2 rounded-full transition-all"
                        style={{ width: `${project.completion}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      {project.completion}%
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <button className="text-text-secondary-light dark:text-text-secondary-dark hover:text-electric-blue">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
