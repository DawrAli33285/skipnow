'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function ServiceSection({
  titleStart,
  titleAccent,
  description,
  bullets,
  ctaLabel = 'Learn More',
  ctaHref = '#',
  imageSrc,
  imageAlt,
  imageFirst = false,
  marginTop = 100,
}) {
  return (
    <section className={`mt-[${marginTop}px] px-5 md:px-[118px]`}>
      <div className="max-w-[980px] mx-auto">
        <div
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-[20px] items-stretch ${
            imageFirst ? 'md:[&>*:first-child]:order-2' : ''
            }`}
        >
            <div className="bg-[#5BC23E] rounded-2xl p-[20px] md:px-[20px] md:py-[40px] flex flex-col justify-center">
            <h2 className="text-white font-extrabold text-[28px] md:text-[40px] leading-[1.15]">
                {titleStart} <span className="text-[#F5A623]">{titleAccent}</span>
            </h2>

            <p className="text-white mt-4 text-[15px] md:text-[17px] leading-[1.5]">
                {description}
            </p>

            <ul className="mt-4 space-y-2">
                {bullets.map((b) => (
                <li key={b} className="text-white text-[15px] md:text-[16px] flex items-start gap-2">
                    <span className="text-white">✓</span>
                    <span>{b}</span>
                </li>
                ))}
            </ul>

            <Link
                href={ctaHref}
                className="mt-6 inline-flex items-center justify-center self-start bg-[#F5A623] hover:bg-transparent transition-colors text-white font-semibold text-[14px] px-7 py-3 rounded-md no-underline"
            >
                {ctaLabel}
            </Link>
            </div>

            <div className="relative w-full h-[260px] md:h-auto md:min-h-[420px] rounded-2xl overflow-hidden">
            <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
            />
            </div>
        </div>
      </div>
    </section>
  )
}
