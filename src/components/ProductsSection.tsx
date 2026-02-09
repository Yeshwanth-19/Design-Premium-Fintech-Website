import { Target, TrendingUp, Gift } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProductsSection() {
  const products = [
    {
      id: 'grow',
      icon: Target,
      title: 'Grow Folio',
      description: 'Goal-based investing like SIP',
      details: 'Plan for weddings, education, or future milestones',
      cta: 'Start a Goal',
      image: 'https://images.unsplash.com/photo-1633158829556-6ea20ad39b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBzYXZpbmdzJTIwZ29hbCUyMHRyYWNraW5nfGVufDF8fHx8MTc3MDYzMzcxMHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'gold',
      icon: TrendingUp,
      title: 'Gold Folio',
      description: 'Buy and sell Digital Gold & Silver anytime',
      details: 'Real-time pricing with secure storage',
      cta: 'Buy / Sell Now',
      image: 'https://images.unsplash.com/photo-1729807260522-9e0b5e3e5a04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBwaG9uZSUyMGdvbGQlMjB0cmFkaW5nJTIwYXBwfGVufDF8fHx8MTc3MDYzMzcwNnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'gift',
      icon: Gift,
      title: 'Gift Folio',
      description: 'Send Digital Gold to family, friends, or employees',
      details: 'Perfect for celebrations and corporate rewards',
      cta: 'Send a Gift',
      image: 'https://images.unsplash.com/photo-1733507267119-5b7ea4a989cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwZ2lmdCUyMHNlbmRpbmclMjBzbWFydHBob25lfGVufDF8fHx8MTc3MDYzMzcwNnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <section id="products" className="py-20 bg-gradient-to-b from-white to-[#f8fdf9]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#184F38] mb-4">
            Our Folios
          </h2>
          <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto">
            Choose the right way to invest in digital gold and silver
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const IconComponent = product.icon;
            return (
              <div
                key={product.id}
                className="bg-white rounded-lg border border-[#D3D3D3] overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Icon and Title */}
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#E6AE61]/10 flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-[#E6AE61]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-[#184F38] mb-1">
                        {product.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-[#333333]">
                      {product.description}
                    </p>
                    <p className="text-sm text-[#6B6B6B]">
                      {product.details}
                    </p>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full py-3 px-4 bg-[#184F38] text-white font-medium rounded-lg hover:bg-[#0f3d2a] transition-colors">
                    {product.cta}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
