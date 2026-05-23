'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

const links = ['HOME', 'BLOG', 'SKIP HIRE', 'JUNK REMOVAL', 'ABOUT', 'FAQ', 'CONTACT', 'Shop']

const PhoneIcon = () => (
  <svg data-bbox="20.001 20 159.998 160.001" viewBox="0 0 200 200" height="22" width="22" xmlns="http://www.w3.org/2000/svg">
    <path fill="#A7E911" d="M159.449 180c-.634 0-1.26-.028-1.88-.084-23.876-2.589-47.047-10.815-67.108-23.8-18.6-11.798-34.717-27.886-46.564-46.495-13.03-20.074-21.274-43.307-23.811-67.147-1.027-11.366 7.334-21.371 18.631-22.39a20.688 20.688 0 0 1 1.839-.083h22.441l.2-.001c10.15 0 18.89 7.56 20.321 17.663a90.246 90.246 0 0 0 4.936 19.805c2.813 7.467.996 15.971-4.631 21.655l-6.441 6.426a114.027 114.027 0 0 0 36.943 36.871l6.414-6.404c5.713-5.642 14.238-7.457 21.73-4.642a90.695 90.695 0 0 0 19.778 4.916c10.37 1.462 17.968 10.383 17.747 20.778v22.335c.046 11.301-9.146 20.552-20.491 20.598l-.054-.001zM63.145 31.209l-.094.001H40.555c-.278 0-.555.013-.833.038-5.125.462-8.923 5.007-8.46 10.131 2.341 22.008 9.982 43.543 22.085 62.188 10.995 17.272 25.917 32.166 43.182 43.116 18.638 12.063 40.114 19.689 62.151 22.079.192.018.593.049.785.029 5.144-.022 9.321-4.223 9.3-9.366v-22.421a9.339 9.339 0 0 0-8.038-9.609 101.852 101.852 0 0 1-22.198-5.524 9.393 9.393 0 0 0-9.871 2.094l-9.477 9.46a5.614 5.614 0 0 1-6.746.909 125.228 125.228 0 0 1-46.989-46.9 5.592 5.592 0 0 1 .91-6.733l9.501-9.483c2.535-2.559 3.358-6.422 2.079-9.819a101.42 101.42 0 0 1-5.545-22.22c-.643-4.537-4.613-7.97-9.246-7.97z"/>
  </svg>
)

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="hidden lg:flex relative w-full bg-[#4CAF50] px-[100px] pt-[53px] pb-[96px] items-center justify-between">
        <Link href="/">
          <Image
            src="https://static.wixstatic.com/media/8c5c6d_8bd4453671f94373b62b5bb23d7402f1~mv2.png/v1/crop/x_86,y_148,w_417,h_76/fill/w_180,h_33,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/8c5c6d_8bd4453671f94373b62b5bb23d7402f1~mv2.png"
            alt="SkipNow.ie"
            width={180}
            height={33}
            priority
          />
        </Link>

        <ul className="flex items-center gap-1 list-none">
          {links.map((link) => (
            <li key={link}>
              <Link
                href={`/${link.toLowerCase().replace(/ /g, '-')}`}
                className="text-[#F5F5F5] text-[14px] tracking-[0.1em] px-[9px] py-[7px] transition-all duration-200 hover:text-[#A7E911]"
              >
                {link}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/quote"
          className="bg-[#FFB000] hover:bg-[#C8E0FE] text-[#F5F5F5] text-[14px] tracking-[0.1em] px-5 py-2.5 rounded-[5px] transition-all duration-200 no-underline"
        >
          Get a Quote
        </Link>
      </nav>

      <nav className="lg:hidden absolute top-0 left-0 w-full z-50 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Image
              src="https://static.wixstatic.com/media/8c5c6d_8bd4453671f94373b62b5bb23d7402f1~mv2.png/v1/crop/x_86,y_148,w_417,h_76/fill/w_180,h_33,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/8c5c6d_8bd4453671f94373b62b5bb23d7402f1~mv2.png"
              alt="SkipNow.ie"
              width={130}
              height={24}
              priority
            />
          </Link>
          <Link href="tel:0851642467" className="border border-[#A7E911] rounded-[8px] p-1.5 flex items-center justify-center">
            <PhoneIcon />
          </Link>
        </div>

        <button
          className="flex flex-col gap-[5px] p-1 cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-[2px] bg-white rounded transition-all duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`block w-6 h-[2px] bg-white rounded transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-[2px] bg-white rounded transition-all duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </nav>

      {open && (
        <div className="lg:hidden fixed inset-0 z-[100] bg-[#f5f5f3] flex flex-col">
          <div className="flex items-center justify-between px-5 py-5 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#4CAF50] rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                </svg>
              </div>
              <span className="text-[#4CAF50] font-semibold text-[15px]">Log In</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-black text-[24px] leading-none">✕</button>
          </div>

          <div className="flex flex-col items-center justify-center flex-1 gap-2">
            {links.map((link, i) => (
              <Link
                key={link}
                href={`/${link.toLowerCase().replace(/ /g, '-')}`}
                className={`text-[18px] tracking-[0.05em] py-4 no-underline transition-colors ${i === 0 ? 'text-[#4CAF50]' : 'text-black hover:text-[#4CAF50]'}`}
                onClick={() => setOpen(false)}
              >
                {link}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  )
}