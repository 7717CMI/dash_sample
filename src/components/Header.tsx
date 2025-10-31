import { Search, Bell, Settings, Moon, Sun, User } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-navy-dark border-b border-gray-200 dark:border-navy-light px-4 lg:px-8 py-5">
      <div className="flex items-center justify-between gap-4">
        {/* Breadcrumb */}
        <div className="hidden md:flex items-center gap-2 text-sm text-text-secondary-light dark:text-text-secondary-dark">
          <span className="hover:text-electric-blue cursor-pointer">Pages</span>
          <span>/</span>
          <span className="text-text-primary-light dark:text-text-primary-dark font-medium">Dashboard</span>
        </div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hidden lg:flex flex-1 max-w-md mx-8"
        >
          <motion.div
            whileFocus={{ scale: 1.02 }}
            className="relative w-full"
          >
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary-light dark:text-text-secondary-dark" size={18} />
            <input
              type="text"
              placeholder="Type here..."
              className="w-full bg-gray-100 dark:bg-navy-card border-none rounded-full pl-12 pr-4 py-2.5 text-sm text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark focus:outline-none focus:ring-2 focus:ring-electric-blue transition-all"
            />
          </motion.div>
        </motion.div>

        {/* Right Icons */}
        <div className="flex items-center gap-2 lg:gap-4 ml-auto">
          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-navy-card text-text-secondary-light dark:text-text-secondary-dark hover:text-electric-blue transition-all"
          >
            <Bell size={20} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-navy-card text-text-secondary-light dark:text-text-secondary-dark hover:text-electric-blue transition-all"
          >
            <Settings size={20} />
          </motion.button>
          <motion.button
            onClick={toggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-navy-card text-text-secondary-light dark:text-text-secondary-dark hover:text-electric-blue transition-all"
          >
            <motion.div
              key={theme}
              initial={{ rotate: 0, scale: 0.8 }}
              animate={{ rotate: 360, scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </motion.div>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-navy-card transition-all"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-8 h-8 bg-gradient-to-br from-electric-blue to-cyan-accent rounded-full flex items-center justify-center"
            >
              <User className="text-white" size={16} />
            </motion.div>
          </motion.button>
        </div>
      </div>
    </header>
  )
}
