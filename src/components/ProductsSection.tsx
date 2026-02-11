import { Target, TrendingUp, Gift } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ProductsSection() {
  const products = [
    {
      id: "grow",
      icon: Target,
      title: "Grow Folio",
      description: "Goal-based investing like SIP",
      details: "Plan for weddings, education, or future milestones",
      cta: "Start a Goal",
      image:
        "https://images.unsplash.com/photo-1633158829556-6ea20ad39b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: "gold",
      icon: TrendingUp,
      title: "Gold Folio",
      description: "Buy and sell Digital Gold & Silver anytime",
      details: "Instant digital gold and silver trading with transparent pricing and secure storage",
      cta: "Buy / Sell Now",
      image:
        "https://images.unsplash.com/photo-1729807260522-9e0b5e3e5a04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: "gift",
      icon: Gift,
      title: "Gift Folio",
      description: "Send Digital Gold to family, friends, or employees",
      details: "Perfect for celebrations and corporate rewards",
      cta: "Send a Gift",
      image:
        "https://images.unsplash.com/photo-1733507267119-5b7ea4a989cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
  ];

  return (
    <section id="products" className="py-20 bg-white"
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
            Our Folios
          </h2>
          <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto">
            Choose the right way to invest in digital gold and silver
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {products.map((product) => {
            const IconComponent = product.icon;

            return (
              <div
                key={product.id}
                className="bg-white rounded-lg border border-[#D3D3D3]
                           overflow-hidden flex flex-col h-full"
              >
                {/* Image */}
                <div className="relative h-48 shrink-0">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="space-y-4 flex-1 mb-2">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-lg bg-[#fed42d]/10 flex items-center justify-center shrink-0">
                        <IconComponent className="w-6 h-6 text-[#fed42d]" />
                      </div>
                      <h3 className="font-bold text-xl text-[#184F38]">
                        {product.title}
                      </h3>
                    </div>

                    <p className="text-sm font-medium text-[#333333] line-clamp-2">
                      {product.description}
                    </p>

                    <p className="text-sm text-[#6B6B6B] line-clamp-2 ">
                      {product.details}
                    </p>
                  </div>

                  <button
                    className="mt-5 w-full py-3 px-4 bg-[#184F38]
                               text-white font-medium rounded-lg
                               hover:bg-[#0f3d2a] transition-colors"
                  >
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


