import React from 'react'
import { motion } from 'framer-motion'

export default function TopTicker() {
  const text = "🔥 Farcaster-Punks mint live on Base 🔵 • "
  const repeated = text.repeat(12)

  return (
    <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-indigo-900/40 to-indigo-600/20">
      <motion.div
        className="whitespace-nowrap py-2 text-sm font-semibold tracking-wider text-white"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ ease: 'linear', duration: 24, repeat: Infinity }}
      >
        {repeated}
      </motion.div>
    </div>
  )
}
