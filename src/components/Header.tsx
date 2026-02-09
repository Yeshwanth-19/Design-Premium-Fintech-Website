import { Menu } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#D3D3D3] shadow-sm">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-[#184F38] flex items-center justify-center">
                <span className="text-xl font-bold text-[#E6AE61]">GM</span>
              </div>
              <span className="font-bold text-xl text-[#184F38]">GiftMint</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#products" className="text-sm text-[#333333] hover:text-[#184F38] transition-colors">
              Products
            </a>
            <a href="#how-it-works" className="text-sm text-[#333333] hover:text-[#184F38] transition-colors">
              How It Works
            </a>
            <a href="#corporate" className="text-sm text-[#333333] hover:text-[#184F38] transition-colors">
              Corporate
            </a>
            <a href="#why-giftmint" className="text-sm text-[#333333] hover:text-[#184F38] transition-colors">
              Why GiftMint
            </a>
            <a href="#contact" className="text-sm text-[#333333] hover:text-[#184F38] transition-colors">
              Contact
            </a>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="px-6 py-2.5 text-sm font-medium border border-[#184F38] text-[#184F38] rounded-md hover:bg-[#184F38] hover:text-white transition-colors">
              Book Demo
            </button>
            <button className="px-6 py-2.5 text-sm font-medium bg-[#E6AE61] text-[#333333] rounded-md hover:bg-[#d4a057] transition-colors shadow-sm">
              Start Saving
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[#333333]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#D3D3D3]">
            <nav className="flex flex-col gap-4">
              <a href="#products" className="text-sm text-[#333333] hover:text-[#184F38]">
                Products
              </a>
              <a href="#how-it-works" className="text-sm text-[#333333] hover:text-[#184F38]">
                How It Works
              </a>
              <a href="#corporate" className="text-sm text-[#333333] hover:text-[#184F38]">
                Corporate
              </a>
              <a href="#why-giftmint" className="text-sm text-[#333333] hover:text-[#184F38]">
                Why GiftMint
              </a>
              <a href="#contact" className="text-sm text-[#333333] hover:text-[#184F38]">
                Contact
              </a>
              <div className="flex flex-col gap-2 mt-2">
                <button className="px-6 py-2.5 text-sm font-medium border border-[#184F38] text-[#184F38] rounded-md">
                  Book Demo
                </button>
                <button className="px-6 py-2.5 text-sm font-medium bg-[#E6AE61] text-[#333333] rounded-md">
                  Start Saving
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
