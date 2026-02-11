import { CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function BuySellSection() {
  const features = [
    'Live gold & silver prices',
    'Instant liquidity',
    'Secure vault storage',
    '24K purity guaranteed',
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#EDEDED] to-[#f0f0f0]"
     style={{
        backgroundImage:
          "url('/src/assets/Vector.png'), linear-gradient(135deg, #ffffff 0%, #f8fdf9 55%, #f5f9f7 100%)",
        backgroundRepeat: "repeat, no-repeat",
        backgroundPosition: "top left, center",
        backgroundSize: "520px auto, cover",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1612178991541-b48cc8e92a4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwZmluYW5jaWFsJTIwdHJhZGluZyUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzA2MzM3NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Buy and Sell Digital Gold"
                className="w-full h-auto object-cover"
              />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-[#fed42d] rounded-full px-6 py-3 shadow-lg">
              <div className="text-center">
                <div className="font-bold text-[#333333] text-lg">Live Prices</div>
                <div className="text-xs text-[#333333]">24/7 Trading</div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#184F38] mb-4">
                Buy, Sell, and Track Anytime
              </h2>
              <p className="text-lg text-[#6B6B6B]">
                Start investing in digital gold and silver with complete transparency and security
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-[#32986E]" />
                  </div>
                  <span className="text-base text-[#333333] font-medium">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <button className="px-8 py-4 bg-[#184F38] text-white font-semibold rounded-lg hover:bg-[#0f3d2a] transition-colors shadow-md">
                Start Investing
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


