import { ImageWithFallback } from './figma/ImageWithFallback';
import HeroImage from "../assets/money-fantasy-scene.jpg"
export function HeroSection() {
  return (
    <section
      className="bg-gradient-to-br from-white via-[#f8fdf9] to-[#f5f9f7] py-20 lg:py-20"
      style={{
        backgroundImage:
          "url('/src/assets/Vector.png'), linear-gradient(135deg, #ffffff 0%, #f8fdf9 55%, #f5f9f7 100%)",
        backgroundRepeat: "repeat, no-repeat",
        backgroundPosition: "top left, center",
        backgroundSize: "520px auto, cover",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#184F38] leading-tight">
                Invest in Digital Gold & Silver
              </h1>
              <p className="text-xl lg:text-2xl text-[#184F38] font-semibold">
                Save, Grow, and Gift with Confidence
              </p>
            </div>
            
            <p className="text-base lg:text-lg text-[#6B6B6B] leading-relaxed max-w-xl">
              Start small, buy anytime, sell instantly, or gift meaningful wealth to your loved ones and employees.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#app-download"
                className="inline-flex items-center justify-center px-8 py-4 font-semibold bg-[#fed42d] text-[#333333] rounded-lg hover:bg-[#d4a057] transition-all shadow-md hover:shadow-lg"
              >
                Start Saving
              </a>
              {/* <button className="px-8 py-4 font-semibold border-2 border-[#184F38] text-[#184F38] rounded-lg hover:bg-[#184F38] hover:text-white transition-all">
                Book Corporate Demo
              </button> */}
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#32986E] flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm text-[#333333]">24K BIS Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#32986E] flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm text-[#333333]">100% Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#32986E] flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm text-[#333333]">Instant Liquidity</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                // src="https://images.unsplash.com/photo-1762463176319-8416bf1e6a8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYmFycyUyMHdlYWx0aCUyMGludmVzdG1lbnR8ZW58MXx8fHwxNzcwNjMzNzA3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                src={HeroImage}
                alt="Digital Gold Investment"
                className="w-full h-auto object-cover"
              />
              {/* Gold accent overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#184F38]/20 to-transparent"></div>
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 border border-[#D3D3D3]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#fed42d]/20 flex items-center justify-center">
                  <span className="text-2xl">🏆</span>
                </div>
                <div>
                  <div className="font-bold text-[#184F38]">Trusted Platform</div>
                  {/* <div className="text-sm text-[#6B6B6B]">10,000+ investors</div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


