'use client'

import Link from 'next/link'

export default function Hero() {
  const ArrowSVG = () => (
    <svg viewBox="0 0 60 60" className="w-[14px] h-[14px] shrink-0" xmlns="http://www.w3.org/2000/svg">
      <path d="M46.5 28.9L20.6 3c-.6-.6-1.6-.6-2.2 0l-4.8 4.8c-.6.6-.6 1.6 0 2.2l19.8 20-19.9 19.9c-.6.6-.6 1.6 0 2.2l4.8 4.8c.6.6 1.6.6 2.2 0l21-21 4.8-4.8c.8-.6.8-1.6.2-2.2z" fill="currentColor"/>
    </svg>
  )

  const GoogleG = () => (
    <svg viewBox="0 0 48 48" className="w-[26px] h-[26px] md:w-[40px] md:h-[40px] shrink-0" xmlns="http://www.w3.org/2000/svg">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.6 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C41 35.5 44 30.2 44 24c0-1.3-.1-2.4-.4-3.5z"/>
    </svg>
  )

  return (
    <section className="relative flex items-center overflow-hidden min-h-[620px]">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center md:bg-fixed brightness-[0.55]"
        style={{ backgroundImage: `url('https://static.wixstatic.com/media/d29b15_afe98e469d134afa9277ecd8802dda98~mv2.jpg/v1/fill/w_1024,h_675,al_c,q_85,enc_avif,quality_auto/d29b15_afe98e469d134afa9277ecd8802dda98~mv2.jpg')` }}
      />

      <div className="relative z-10 w-full flex flex-col items-center text-center px-5 py-12 md:items-start md:text-left md:pl-[118px] md:pr-[48px] md:py-[60px]">
        <h1 className="text-white uppercase text-[26px] leading-[32px] md:text-[54px] md:leading-[64px] font-extrabold tracking-tight">
          Nationwide <span className="text-[#A7E911]">Skip Hire</span> &<br />
          <span className="text-[#A7E911]">Junk Removal Service</span>
        </h1>

        <p className="text-white mt-3 mb-5 md:mt-4 md:mb-6 text-[14px] md:text-[17px] leading-[1.4] md:leading-[1.35] max-w-[300px] md:max-w-[520px]">
          Fast, affordable and hassle-free waste removal. Book a skip or arrange junk collection in minutes.
        </p>

        <button className="group flex items-center bg-white rounded-full w-full max-w-[343px] pl-4 pr-2 py-[10px] gap-[10px] border-none cursor-pointer mb-3 shadow-sm">
          <svg className="w-[16px] h-[18px] fill-[#44B94A] shrink-0" viewBox="45.66 19.999 108.681 160.001" xmlns="http://www.w3.org/2000/svg">
            <path d="m97.67 180-34.777-58.991c-13.754-24.962-26.418-50.921-8.101-77.526 22.436-32.588 72.327-31.025 92.254 3.227 14.25 24.495 5.413 44.876-7.639 67.045-12.987 22.058-27.675 43.186-40.685 65.243zm33.117-107.402c0-17.159-13.931-31.069-31.116-31.069s-31.116 13.91-31.116 31.069 13.931 31.069 31.116 31.069 31.116-13.91 31.116-31.069"/>
          </svg>
          <p className="flex-1 text-center md:text-left text-[#222] group-hover:text-[#44B94A] text-[14px] font-medium m-0 transition-colors">
            Enter Your Eircode Or Town
          </p>
          <span className="flex items-center justify-center w-[26px] h-[26px] rounded-full bg-[#44B94A] shrink-0">
            <ArrowSVG />
          </span>
        </button>

        <Link
          href="/prices"
          className="flex items-center justify-center gap-2 w-full max-w-[343px] px-[20px] py-[12px] rounded-full bg-[#7CC142] text-white text-[14px] font-semibold no-underline mb-3 transition-all duration-200 hover:bg-white hover:text-[#7CC142] shadow-sm"
        >
          <span>See The Prices</span>
          <ArrowSVG />
        </Link>

        <Link
          href="/van-collection"
          className="flex items-center justify-center gap-2 w-full max-w-[343px] px-[20px] py-[12px] rounded-full bg-[#F5A623] text-white text-[14px] font-semibold no-underline transition-all duration-200 hover:bg-white hover:text-[#F5A623] shadow-sm"
        >
          <span>Prefer Van Collection</span>
          <ArrowSVG />
        </Link>

        <div className="rounded-[24px] mt-6 bg-black/30 backdrop-blur-sm px-4 py-3 md:px-5 border w-full max-w-[343px] border-white/40 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="text-[#7CC142] font-extrabold text-[34px] md:text-[40px] leading-none">4.8</span>
            <span className="text-[#7CC142] text-[24px] md:text-[30px] tracking-[3px] md:tracking-[4px] leading-none">★★★★★</span>
          </div>
          <p className="text-white text-[14px] md:text-[16px] font-medium mt-1 md:hidden">Verified reviews</p>
          <p className="text-white text-[18px] font-semibold mt-1 hidden md:block">Verified reviews</p>

          <div className="flex items-center justify-center md:justify-start gap-6 mt-2 md:mt-[10px]">
            <div className="flex items-center gap-1.5 text-white text-[14px] md:text-[18px] font-medium">
              <span className="text-[#F5A623] text-[22px] md:text-[33px] leading-none">★</span> Trustpilot
            </div>
            <div className="flex items-center gap-1.5 text-white text-[14px] md:text-[18px] font-medium">
              <GoogleG /> Google
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
