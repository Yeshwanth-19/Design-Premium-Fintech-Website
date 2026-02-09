import { Upload, BarChart3, Palette, FileText } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function CorporateSection() {
  const features = [
    {
      icon: Upload,
      title: 'Bulk gifting (CSV)',
      description: 'Upload employee lists and distribute gifts at scale',
    },
    {
      icon: BarChart3,
      title: 'Budget control',
      description: 'Set limits and track spending in real-time',
    },
    {
      icon: Palette,
      title: 'Company branding',
      description: 'Customize gifts with your company logo',
    },
    {
      icon: FileText,
      title: 'Usage reports',
      description: 'Detailed analytics and engagement metrics',
    },
  ];

  return (
    <section id="corporate" className="py-20 bg-[#EDEDED]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div className="space-y-8">
            <div>
              <div className="inline-block px-4 py-2 bg-[#E6AE61]/20 rounded-full mb-4">
                <span className="text-sm font-semibold text-[#184F38]">CORPORATE SOLUTIONS</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#184F38] mb-4">
                Modern Digital Rewards for Your Workforce
              </h2>
              <p className="text-lg text-[#6B6B6B]">
                Empower your HR team with the most advanced corporate gifting platform
              </p>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-lg bg-[#E6AE61]/20 flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-[#E6AE61]" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#333333] mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-xs text-[#6B6B6B]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-4 bg-[#184F38] text-white font-semibold rounded-lg hover:bg-[#0f3d2a] transition-colors shadow-md">
                Book a Demo
              </button>
              <button className="px-8 py-4 border-2 border-[#184F38] text-[#184F38] font-semibold rounded-lg hover:bg-[#184F38] hover:text-white transition-all">
                Download Brochure
              </button>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBvZmZpY2UlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzcwNTkzNzc3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Corporate Team"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Floating testimonial */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 max-w-xs border border-[#D3D3D3]">
              <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-4 h-4 text-[#E6AE61] fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-[#333333] mb-2">
                "Best corporate gifting solution we've used"
              </p>
              <p className="text-xs text-[#6B6B6B]">— HR Manager, Tech Company</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
