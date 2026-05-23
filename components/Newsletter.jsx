'use client'
import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  return (
    <section className="bg-[#f5f5f3] py-[60px] px-5">
      <div className="max-w-[980px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">

        <div className="max-w-[520px]">
          <h2 className="text-black text-[28px] md:text-[35px] font-bold leading-tight mb-3">
            Don't Let the Good Stuff Go to Waste!
          </h2>
          <p className="text-black text-[16px] mb-2">
            Get eco-tips, special offers & collection reminders straight to your inbox.
          </p>
          <p className="text-gray-400 text-[14px]">
            Stay in the loop with Kollect. From clever decluttering hacks to the latest skip bag offers – we've got you covered.
          </p>
        </div>

        <div className="flex items-center md:flex-row flex-col md:gap-3 gap-[24px] shrink-0">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="border border-black rounded-md px-4 py-3 text-[14px] text-black outline-none w-full md:w-[280px] bg-white"
          />
          <button className="group relative bg-[#4CAF50] w-full md:w-fit transition-colors text-white font-semibold text-[14px] px-6 py-3 rounded-md whitespace-nowrap overflow-hidden">
            <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            <span className="relative z-10">Yes, I Want In!</span>
        </button>
        </div>

      </div>
    </section>
  )
}