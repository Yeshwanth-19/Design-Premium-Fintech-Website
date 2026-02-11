import { Folder, DollarSign, CreditCard, TrendingUp } from 'lucide-react';

export function HowItWorksSection() {
  const steps = [
    {
      id: 1,
      icon: Folder,
      title: 'Choose Folio',
      description: 'Select Grow, Gold, or Gift',
    },
    {
      id: 2,
      icon: DollarSign,
      title: 'Enter Amount',
      description: 'Start from as low as ₹10',
    },
    {
      id: 3,
      icon: CreditCard,
      title: 'Secure Payment',
      description: 'Multiple payment options',
    },
    {
      id: 4,
      icon: TrendingUp,
      title: 'Track or Gift',
      description: 'Monitor or share instantly',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-[#EDEDED]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#184F38] mb-4">
            How It Works
          </h2>
          <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto">
            Get started in four simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector Line - Desktop */}
          <div className="hidden lg:block absolute top-1/4 left-0 right-0 h-0.5 bg-[#fed42d]/30" style={{ top: '60px' }}></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={step.id} className="relative">
                  {/* Step Card */}
                  <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-[#D3D3D3]">
                    {/* Icon with number */}
                    <div className="relative mb-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#fed42d] to-[#d4a057] flex items-center justify-center mx-auto">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#184F38] flex items-center justify-center">
                        <span className="text-sm font-bold text-white">{step.id}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="text-center">
                      <h3 className="font-bold text-lg text-[#184F38] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#6B6B6B]">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Arrow connector for mobile */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-4">
                      <svg className="w-6 h-6 text-[#fed42d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-[#184F38] text-white font-semibold rounded-lg hover:bg-[#0f3d2a] transition-colors shadow-md">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  );
}


