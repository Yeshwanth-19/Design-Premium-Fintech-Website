import { Users, Building2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import giftImage from "../assets/gift.jpg"

export function GiftFolioSection() {
  const individualOccasions = ['Birthdays', 'Weddings', 'Festivals'];
  const corporateUses = ['Employee rewards', 'Client gifting', 'Bulk distribution'];

  return (
    <section className="py-20 bg-gradient-to-b from-[#f8fdf9] to-white"
     style={{
        backgroundImage:
          "url('/src/assets/Vector.png'), linear-gradient(135deg, #ffffff 0%, #f8fdf9 55%, #f5f9f7 100%)",
        backgroundRepeat: "repeat, no-repeat",
        backgroundPosition: "top left, center",
        backgroundSize: "520px auto, cover",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Left - Image */}
          <div className="relative order-2 lg:order-1 h-full">
            <div className="rounded-2xl overflow-hidden shadow-xl h-full min-h-96">
              <ImageWithFallback
                // src="https://images.unsplash.com/photo-1761394042553-0cf1e534f5b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBjZWxlYnJhdGluZyUyMGdpZnQlMjByZWNlaXZpbmd8ZW58MXx8fHwxNzcwNjMzNzYzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                src={giftImage}
                alt="Gift Digital Gold"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8 order-1 lg:order-2 h-full flex flex-col">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#184F38] mb-4">
                Gift Wealth for Every Occasion
              </h2>
              <p className="text-lg text-[#6B6B6B]">
                Send meaningful gifts that grow in value
              </p>
            </div>

            {/* For Individuals */}
            <div className="bg-[#f8fdf9] rounded-xl p-6 border border-[#D3D3D3]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#fed42d]/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#fed42d]" />
                </div>
                <h3 className="font-bold text-xl text-[#184F38]">
                  For Individuals
                </h3>
              </div>
              <ul className="space-y-2">
                {individualOccasions.map((occasion, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#fed42d]"></div>
                    <span className="text-sm text-[#333333]">{occasion}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* For Corporate */}
            <div className="bg-[#f8fdf9] rounded-xl p-6 border border-[#D3D3D3]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#fed42d]/20 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-[#fed42d]" />
                </div>
                <h3 className="font-bold text-xl text-[#184F38]">
                  For Corporate
                </h3>
              </div>
              <ul className="space-y-2">
                {corporateUses.map((use, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#fed42d]"></div>
                    <span className="text-sm text-[#333333]">{use}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            {/* <div className="pt-2">
              <button className="px-8 py-4 bg-[#fed42d] text-[#333333] font-semibold rounded-lg hover:bg-[#d4a057] transition-colors shadow-md">
                Explore Corporate Gifting
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}


