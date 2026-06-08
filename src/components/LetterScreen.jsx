"use client"

import { motion } from "motion/react"
import { Heart, ArrowRight } from "lucide-react"
import Image from "next/image"

export default function LetterScreen({ onNext }) {
  const paragraphs = [
    "You're not just someone I talk to or laugh with, you're the one who understands me even when I stay quiet. In a world where people leave without reasons, you stayed—through my mood swings, my overthinking, and the days I didn't even understand myself.",
    "We may not talk every day, but nothing ever changes between us. No matter how busy life gets, we always find our way back like we never left. That's what makes our bond different... it's not temporary, it's real.",
    "You've seen my worst side, my insecure moments, my silence—and still chose to stay. You made my hard days easier and my happy moments even better just by being there.",
    "And maybe I don't say it enough, but having you in my life means everything to me. No matter what happens, you'll always be my safe place, my comfort... and forever my bestie.",
    "Our bond isn't about perfection, it's not about always agreeing or always being happy—it's about understanding, patience, and knowing that no matter what happens, we'll always have each other."
  ]

  return (
    <div className="min-h-screen relative py-12 px-4">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(6,182,212,0.08),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(236,72,153,0.08),transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
            To My Bestie...
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start bg-black/40 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-pink-500/30 shadow-2xl">
          
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="w-full md:w-1/2 flex-shrink-0"
          >
            <div className="relative w-full aspect-[3/4] md:aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
              <Image
                src="/images/1.jpg"
                alt="Us"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </motion.div>

          {/* Letter Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="w-full md:w-1/2 space-y-4"
          >
            {paragraphs.map((text, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.2, duration: 0.5 }}
                className="text-gray-200 text-sm md:text-base leading-relaxed font-light text-justify"
              >
                {text}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="pt-6 flex justify-end"
            >
              <Heart className="w-8 h-8 text-pink-500 fill-pink-500/50 animate-pulse" />
            </motion.div>
          </motion.div>
        </div>

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
          className="mt-12 text-center"
        >
          <button
            onClick={onNext}
            className="group px-8 py-3 bg-gradient-to-r from-cyan-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 border border-white/20 hover:border-white/50"
          >
            <span className="flex items-center gap-2">
              Continue
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </motion.div>
      </div>
    </div>
  )
}
