import Link from 'next/link'

const TruckIcon = ({ color }) => (
  <div className={`w-[46px] h-[46px] rounded-full flex items-center justify-center shrink-0`} style={{ background: color }}>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-[26px] h-[26px] fill-white">
      <path d="M61.8 27.3l-8-12A2 2 0 0 0 52 14H44V10a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v36a2 2 0 0 0 2 2h4a8 8 0 0 0 16 0h16a8 8 0 0 0 16 0h4a2 2 0 0 0 2-2V29a2 2 0 0 0-.2-.7zM44 18h7.3l6 9H44zM12 50a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm28-8H22.8A8 8 0 0 0 8 43.2V12h34zm8 8a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm8-8h-3.8A8 8 0 0 0 44 38v-7h12z"/>
    </svg>
  </div>
)

export default function WhichIsRight() {
  return (
    <section className="bg-[#4CAF50] py-[50px]  md:py-[70px] px-5">

      <h2 className="text-white text-center text-[20px] md:text-[40px] font-bold mb-10 max-w-[700px] mx-auto leading-tight">
        Skip Hire or Junk Removal — <span className="text-[#F5A623]">Which Is Right for You?</span>
      </h2>

      <div className="max-w-[890px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[20px] mb-10">

        <div className="bg-[#f5f5f0] rounded-2xl p-8">
          <div className="flex md:flex-row flex-col md:items-center md:gap-3 gap-2 mb-6">
            <TruckIcon color="#4CAF50" />
            <h3 className="text-[#4CAF50] font-bold text-[25px]">Skip Hire is best if:</h3>
          </div>
          <ul className="space-y-4">
            {["You're doing ongoing work", "You want to load waste over several days", "You have space for a skip"].map((item) => (
              <li key={item} className="flex items-start gap-2 text-[16px] text-black">
                <span className="text-[#4CAF50] font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#f5f5f0] rounded-2xl p-8">
          <div className="flex md:flex-row flex-col md:items-center md:gap-3 gap-2 mb-6">
            <TruckIcon color="#F5A623" />
            <h3 className="text-[#4CAF50] font-bold text-[25px]">Junk Removal is best if:</h3>
          </div>
          <ul className="space-y-4">
            {["You want waste gone immediately", "You don't want a skip on-site", "You want someone else to do the lifting"].map((item) => (
              <li key={item} className="flex items-start gap-2 text-[16px] text-black">
                <span className="text-[#F5A623] font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>

      <div className="text-center">
        <p className="text-black text-[16px] mb-4">Not sure? We're happy to advise.</p>
        <Link
        href="tel:0851642467"
        className="group inline-flex items-center gap-2 bg-[#F5A623] hover:bg-white hover:border hover:border-black transition-colors text-black text-[16px] px-8 py-2 rounded-[10px] no-underline"
        >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-white group-hover:fill-black transition-colors">
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/>
        </svg>
        Call Us: 085 164 2467
        </Link>
      </div>

    </section>
  )
}