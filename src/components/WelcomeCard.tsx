import { Mic } from 'lucide-react'
import { userName } from '../data/dashboardData'

export function WelcomeCard() {
  return (
    <div className="col-span-2 bg-gradient-to-br from-electric-blue via-purple-600 to-cyan-accent rounded-xl p-6 relative overflow-hidden h-full min-h-[200px]">
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 h-full flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">Welcome back, {userName}</h3>
          <p className="text-white/90 text-lg">Glad to see you again! Ask me anything</p>
        </div>
        <div className="flex items-center gap-2 text-white/90 hover:text-white cursor-pointer group">
          <span className="text-sm font-medium">Tap to record</span>
          <Mic size={16} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
      {/* Abstract shapes */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
    </div>
  )
}
