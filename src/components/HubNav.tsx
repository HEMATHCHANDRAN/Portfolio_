import { motion } from 'framer-motion'
import { profile } from '@/data'

type Page = 'personal' | 'experience' | 'projects'

type Props = {
  current: Page
  onNavigate: (to: 'hub' | 'personal' | 'experience' | 'projects') => void
}

const hasResume = profile.contact.resumeUrl && profile.contact.resumeUrl !== '#'

export default function HubNav({ current, onNavigate }: Props) {
  return (
    <motion.nav
      className="mt-12 border-t border-surface-700 pt-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <p className="mb-6 text-center text-sm text-slate-400">
        Need my resume or contact? Use the links below — or return to the hub to pick another section.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <motion.button
          type="button"
          onClick={() => onNavigate('hub')}
          className="group flex items-center gap-2 rounded-xl border-2 border-accent-cyan/50 bg-accent-cyan/10 px-6 py-3 font-semibold text-accent-cyan transition-all hover:bg-accent-cyan/20 hover:shadow-lg hover:shadow-accent-cyan/30"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>←</span> Return to Hub
        </motion.button>
        {hasResume && (
          <a
            href={profile.contact.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border-2 border-accent-teal/50 bg-accent-teal/10 px-6 py-3 font-semibold text-accent-teal transition-all hover:bg-accent-teal/20 hover:shadow-lg"
          >
            Download resume
          </a>
        )}
        {current !== 'experience' && (
          <motion.button
            type="button"
            onClick={() => onNavigate('experience')}
            className="rounded-xl border-2 border-surface-600 bg-surface-800/50 px-6 py-3 font-semibold text-slate-300 transition-all hover:border-accent-teal hover:bg-accent-teal/10 hover:text-accent-teal hover:shadow-lg"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Experience
          </motion.button>
        )}
        {current !== 'projects' && (
          <motion.button
            type="button"
            onClick={() => onNavigate('projects')}
            className="rounded-xl border-2 border-surface-600 bg-surface-800/50 px-6 py-3 font-semibold text-slate-300 transition-all hover:border-accent-teal hover:bg-accent-teal/10 hover:text-accent-teal hover:shadow-lg"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Projects
          </motion.button>
        )}
        {current !== 'personal' && (
          <motion.button
            type="button"
            onClick={() => onNavigate('personal')}
            className="rounded-xl border-2 border-surface-600 bg-surface-800/50 px-6 py-3 font-semibold text-slate-300 transition-all hover:border-accent-teal hover:bg-accent-teal/10 hover:text-accent-teal hover:shadow-lg"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Personal
          </motion.button>
        )}
      </div>
    </motion.nav>
  )
}
