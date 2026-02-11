import { Award, Shield, Target, Zap, Building, CheckCircle } from 'lucide-react';

export function WhyGiftMintSection() {
  const benefits = [
    {
      icon: Award,
      title: '24K BIS Certified',
      description: 'Guaranteed purity and authenticity',
    },
    {
      icon: Shield,
      title: 'Secure Vault Storage',
      description: 'Bank-grade security for your assets',
    },
    {
      icon: Target,
      title: 'Goal-Based Savings',
      description: 'Plan and achieve your financial goals',
    },
    {
      icon: Zap,
      title: 'Instant Buy/Sell',
      description: 'Trade 24/7 with real-time pricing',
    },
    {
      icon: Building,
      title: 'Corporate Solutions',
      description: 'Bulk gifting and employee rewards',
    },
    {
      icon: CheckCircle,
      title: 'Trusted & Compliant',
      description: 'Fully regulated and transparent',
    },
  ];

  return (
    <section id="why-giftmint" className="py-20 bg-white"
     style={{
        backgroundImage:
          "url('/src/assets/Vector.png'), linear-gradient(135deg, #ffffff 0%, #f8fdf9 55%, #f5f9f7 100%)",
        backgroundRepeat: "repeat, no-repeat",
        backgroundPosition: "top left, center",
        backgroundSize: "520px auto, cover",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#184F38] mb-4">
            Why Gfolio?
          </h2>
          <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto">
            The most trusted platform for digital gold and silver investment
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-[#D3D3D3] hover:border-[#fed42d] hover:shadow-lg transition-all duration-300 flex items-center justify-center flex-col"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#fed42d]/20 to-[#fed42d]/5 flex items-center justify-center  mb-4">
                  <IconComponent className="w-7 h-7 text-[#fed42d]" />
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-bold text-lg text-[#184F38] text-center mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-[#6B6B6B]">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        {/* <div className="mt-16 bg-gradient-to-br from-[#184F38] to-[#0f3d2a] rounded-2xl p-8 lg:p-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-[#fed42d] mb-2">
                10,000+
              </div>
              <div className="text-white">
                Active Investors
              </div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-[#fed42d] mb-2">
                ₹50Cr+
              </div>
              <div className="text-white">
                Assets Under Management
              </div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-[#fed42d] mb-2">
                99.9%
              </div>
              <div className="text-white">
                Customer Satisfaction
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}


