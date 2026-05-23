'use client'
import { useState, useEffect } from 'react'

const reviews = [
  {
    name: 'Jane Murphy',
    text: '"Needed a skip for a clear out and it was super easy to book on the website. So happy with the service."',
  },
  {
    name: 'John Doyle',
    text: '"Fantastic service, arrived on time and collected everything without any hassle. Would highly recommend!"',
  },
]

const PrevArrow = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 39 11" className="w-[66px] h-[9px] rotate-180">
    <path d="m33.5 0-.7.7L37.1 5H0v1h37.1l-4.3 4.3.7.7L39 5.5z" fill="currentColor"/>
  </svg>
)

const NextArrow = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 39 11" className="w-[66px] h-[9px]">
    <path d="m33.5 0-.7.7L37.1 5H0v1h37.1l-4.3 4.3.7.7L39 5.5z" fill="currentColor"/>
  </svg>
)

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(true)

  const goTo = (index) => {
    setVisible(false)
    setTimeout(() => {
      setCurrent(index)
      setVisible(true)
    }, 600)
  }

  const prev = () => goTo((current - 1 + reviews.length) % reviews.length)
  const next = () => goTo((current + 1) % reviews.length)

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % reviews.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [current])

  return (
    <section
      className="relative mt-[100px] py-[70px] px-5 bg-cover bg-center bg-fixed overflow-hidden"
      style={{ backgroundImage: `url('https://static.wixstatic.com/media/d29b15_a3061e8522184a308dfea6798e1717a0~mv2.jpg/v1/fill/w_1397,h_924,al_c,q_85,enc_avif,quality_auto/d29b15_a3061e8522184a308dfea6798e1717a0~mv2.jpg')` }}
    >
      <div className="absolute inset-0 bg-black/65 z-0" />

      <div className="relative z-10 max-w-[700px] mx-auto text-center">

        <h2 className="text-white text-[20px] md:text-[40px] font-bold mb-8">
          What Our <span className="text-[#44b94a]">Customers Say</span>
        </h2>

        <div className="flex justify-center gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-[30px] h-[28px] fill-white">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            </svg>
          ))}
        </div>

        <div
          className="transition-opacity duration-700 px-0 md:px-16"
          style={{ opacity: visible ? 1 : 0 }}
        >
          <p className="text-[#a7e911] font-bold text-[18px] md:text-[20px] mb-3">{reviews[current].name}</p>
          <p className="text-white text-[14px] md:text-[16px] leading-relaxed">{reviews[current].text}</p>
        </div>

        <button
          onClick={prev}
          className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 text-white px-4 hover:text-[#a7e911] transition-colors"
        >
          <PrevArrow />
        </button>
        <button
          onClick={next}
          className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 text-white px-4 hover:text-[#a7e911] transition-colors"
        >
          <NextArrow />
        </button>

        <div className="flex justify-center gap-3 mt-8">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                i === current
                  ? 'bg-transparent border-2 border-white'
                  : 'bg-white border-2 border-white'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}