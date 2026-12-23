import { Stars } from '@/os/macos/components/rating-stars';
import type { TestimonialItem } from '@/os/macos/types/TestimonialItem';
import { countryFlags } from './countryFlags';

interface TestimonialCardProps {
  testimonial: TestimonialItem;
}

/**
 * Reusable testimonial card component.
 * Extracted for maintainability and testability.
 */
export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const {
    clientName,
    clientImage,
    clientTitle,
    clientCompanyName,
    country,
    countryCode,
    platformImage,
    testimonial: testimonialText,
  } = testimonial;

  return (
    <div className="bg-white rounded-2xl shadow p-3 md:p-6 flex flex-col gap-3 w-full h-full">
      {/* Rating */}
      <div className="flex justify-center">
        <Stars count={5} color="#F9AFB0" size="text-xl" />
      </div>

      {/* Client info and platform */}
      <div className="flex justify-between items-start">
        <div className="flex items-center pb-2">
          {/* Client avatar with country flag */}
          <div className="relative">
            <img
              src={clientImage}
              alt={`${clientName} portrait`}
              loading="lazy"
              className="w-[60px] h-[60px] rounded-full transition-transform duration-300 ease-out hover:scale-105 hover:shadow-lg hover:brightness-105"
            />
            {countryCode && countryFlags[countryCode.toLowerCase()] && (
              <img
                src={countryFlags[countryCode.toLowerCase()]}
                alt={country}
                className="w-[25px] h-[25px] rounded-full object-cover absolute bottom-[-5px] right-0 border-2 border-white"
                loading="lazy"
              />
            )}
          </div>

          {/* Client name and title */}
          <div className="ps-3">
            <h3 className="text-[16px] md:text-[20px] font-semibold">{clientName}</h3>
            <h4 className="text-[13px] md:text-[14px]">{clientTitle + ' @ ' + clientCompanyName}</h4>
          </div>
        </div>

        {/* Platform logo */}
        {platformImage && <img src={platformImage} alt={`${clientCompanyName} logo`} className="h-8 md:h-10 object-contain" />}
      </div>

      {/* Testimonial text */}
      <p className="text-gray-600 text-sm leading-relaxed">{testimonialText}</p>
    </div>
  );
}
