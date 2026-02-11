import { ImageWithFallback } from "./figma/ImageWithFallback";
import storeImage from "../assets/download-app.jpg";

export function AppDownloadSection() {
  return (
    <section
      id="app-download"
      className="py-20 bg-gradient-to-b from-white via-[#f8fdf9] to-white scroll-mt-24"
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
          {/* Left - Content */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#184F38]">
                Download the Gfolio App
              </h2>
              <p className="text-lg text-[#6B6B6B] max-w-xl">
                Start saving in digital gold, track your portfolio, and gift instantly from your phone.
              </p>
            </div>

            <div className="flex flex-row flex-wrap gap-4">

              {/* App Store */}
              <a
                href="#"
                className="flex items-center gap-3 px-6 py-3 rounded-lg
               bg-[#184F38] text-white font-semibold
               hover:bg-[#0f3d2a] transition-colors
               whitespace-nowrap"
              >
                <span className="flex items-center justify-center w-7 h-7 rounded-md bg-white">
                  <img
                    src="https://cdn.simpleicons.org/apple/000000"
                    alt="App Store"
                    className="w-4 h-4"
                  />
                </span>
                <span className="leading-none">Download on App Store</span>
              </a>

              {/* Google Play */}
              <a
                href="#"
                className="flex items-center gap-3 px-6 py-3 rounded-lg
               border-2 border-[#184F38] text-[#184F38] font-semibold
               hover:bg-[#184F38] hover:text-white transition-colors
               whitespace-nowrap"
              >
                <span className="flex items-center justify-center w-7 h-7 rounded-md bg-white">
                  <img
                    src="https://cdn.simpleicons.org/googleplay/34A853"
                    alt="Google Play"
                    className="w-4 h-4"
                  />
                </span>
                <span className="leading-none">Get it on Google Play</span>
              </a>

            </div>


            <p className="text-sm text-[#6B6B6B]">
              Available for iOS and Android. Requires a verified account.
            </p>
          </div>

          {/* Right - Full Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-[#D3D3D3]">
                <ImageWithFallback
                  src={storeImage}
                  alt="Gfolio app preview"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


