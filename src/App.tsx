import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductsSection } from './components/ProductsSection';
import { BuySellSection } from './components/BuySellSection';
import { GiftFolioSection } from './components/GiftFolioSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { WhyGiftMintSection } from './components/WhyGiftMintSection';
import { CorporateSection } from './components/CorporateSection';
import { AppDownloadSection } from './components/AppDownloadSection';
import { FinalCTASection } from './components/FinalCTASection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ProductsSection />
        <BuySellSection />
        <GiftFolioSection />
        <HowItWorksSection />
        <WhyGiftMintSection />
        <CorporateSection />
        <AppDownloadSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
}


