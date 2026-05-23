import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#4CAF50]">
      <div className="max-w-[1100px] mx-auto px-5 py-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-white font-bold text-[24px] mb-[8px]">SkipNow.ie</h2>
            <p className="text-white text-[14px] leading-relaxed mb-[14px]">
              Same-day skip hire & junk removal across Kildare and Dublin. Licensed waste carriers.
            </p>
            <Link
              href="/prices"
              className="inline-block bg-[#FFB000] hover:bg-[#e89e00] hover:text-[#FFB000] transition-colors text-white font-semibold mt-[10px] text-[15px] px-[18px] py-[10px] rounded-[8px] no-underline"
            >
              Get Instant Price
            </Link>
          </div>

          <div>
            <h3 className="text-[#A7E911] font-bold text-[14px] tracking-[0.1em] uppercase mb-[12px]">Services</h3>
            <ul className="space-y-3">
              {['Skip Hire', 'Junk Removal', 'House Clearance', 'Man with a Van'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white text-[15px] no-underline hover:text-[#e89e00] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[#A7E911] font-bold text-[14px] tracking-[0.1em] uppercase mb-[12px]">Coverage</h3>
            <ul className="space-y-3">
              {['Naas', 'Newbridge', 'Maynooth', 'Celbridge', 'Athy'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white text-[15px] no-underline hover:text-[#e89e00] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[#A7E911] font-bold text-[14px] tracking-[0.1em] uppercase mb-[12px]">Contact</h3>
            <ul className="space-y-3">
              <li>
                <Link href="tel:0851642467" className="text-white text-[15px] no-underline hover:text-[#e89e00] transition-colors">
                  085 164 2467
                </Link>
              </li>
              <li>
                <Link href="mailto:contactskipnow@gmail.com" className="text-white text-[15px] no-underline hover:text-[#e89e00] transition-colors">
                  contactskipnow@gmail.com
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white text-[15px] no-underline hover:text-[#e89e00] transition-colors">
                  Contact form
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-white text-[15px] no-underline hover:text-[#e89e00] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </div>

      <div className="border-t border-white/20 py-5 px-5">
        <p className="text-white text-[13px] text-center">
          © 2026 SkipNow.ie · Licensed waste carriers across Kildare & Dublin ·{' '}
          <Link href="/about" className="text-white hover:text-[#A7E911] transition-colors underline">About</Link>
          {' · '}
          <Link href="/blog" className="text-white hover:text-[#A7E911] transition-colors underline">Blog</Link>
        </p>
      </div>
    </footer>
  )
}