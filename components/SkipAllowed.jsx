export default function SkipAllowed() {
    const allowed = ['Household waste', 'Garden waste', 'Furniture', 'Construction debris']
    const notAllowed = ['Asbestos', 'Paint & chemicals', 'Tyres', 'Gas cylinders']
  
    return (
      <section className="bg-[#4CAF50] mt-[100px] py-[60px] px-5">
  
        <h2 className="text-white text-center text-[32px] font-bold mb-10">
          What Can <span className="text-[#F5A623]">I Put in a Skip?</span>
        </h2>
  
        <div className="max-w-[890px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[20px]">
  
          <div className="bg-[#f5f5f0] rounded-2xl p-8">
            <h3 className="text-[#4CAF50] font-bold text-[18px] mb-6">What Can I Put in a Skip?</h3>
            <ul className="space-y-4">
              {allowed.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] text-black">
                  <span className="text-[18px]">✅</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
  
          <div className="bg-[#f5f5f0] rounded-2xl p-8">
            <h3 className="text-[#4CAF50] font-bold text-[18px] mb-6">What Cannot Go in a Skip?</h3>
            <ul className="space-y-4">
              {notAllowed.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] text-black">
                  <span className="text-[18px]">❌</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
  
        </div>
      </section>
    )
  }