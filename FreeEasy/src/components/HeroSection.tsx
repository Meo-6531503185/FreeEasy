export default function HeroSection() {
  return (
    // 1. Added `flex flex-col` and `overflow-hidden` to strictly fit viewport
    <div className=" relative h-screen w-full bg-gradient-to-b from-[#2CAFCE] via-[#94D4E4] to-[#F0F8FA] font-sans overflow-hidden flex flex-col">
      {/* Top Navigation Bar */}
      {/* 2. Added `shrink-0` so the nav doesn't get squished by flexbox */}
      <nav className="w-full h-16 shrink-0 bg-[linear-gradient(90deg,#075D74_0%,#0B84A3_60%,#0D93B5_70%,#3BB4CE_90%,#67C5D5_100%)] flex items-center px-6 md:px-12 md:py-8">
        <div className="text-white flex flex-col justify-center">
          <img
            src="/public/assets/logo.svg"
            alt="Logo"
            className="w-20 md:w-30"
          />
          <span className="text-[12px] text-[#A8DCE6] tracking-widest font-extrabold">
            フリージー
          </span>
        </div>
      </nav>

      {/* Main Hero Section */}
      {/* 3. Added `flex-1` so it takes exactly the remaining height, and `min-h-0` to prevent overflow */}
      <main className="flex-1 min-h-0 w-full max-w-[1400px] px-6 md:px-20 py-6 md:py-0 flex flex-col lg:flex-row items-center gap-10">
        {/* Left Column: Text Content */}
        <div className="flex-1 w-full space-y-8 lg:space-y-15 z-10">
          {/* Headings */}
          <div className="space-y-4">
            <h1 className="text-3xl md:text-5xl font-bold text-slate-700 leading-[1.15]">
              A Top-Share <br />
              DIY Research Platform <br />
              In Japan
            </h1>
            <div className="flex items-center text-slate-700 font-medium text-lg pt-2">
              <span className="w-[3px] h-6 bg-white mr-3 inline-block"></span>
              Build &bull; Share &bull; See results instantly &mdash;
            </div>
          </div>

          {/* Stats Section */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-18 w-full">
            {/* Stat 1 */}
            <div className="flex items-center gap-3">
              <img
                src="/public/assets/Laurel.svg"
                alt="Laurel Left"
                className="w-12 h-12 lg:w-16 lg:h-16"
              />
              <div className="flex flex-col items-center justify-center text-center mt-2">
                <span className="text-xs font-semibold text-slate-700 leading-tight">
                  Largest number in the industry
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl lg:text-2xl font-bold text-slate-700 tracking-tight">
                    13M
                  </span>
                  <span className="text-sm font-bold text-slate-700">
                    people
                  </span>
                </div>
              </div>
              <img
                src="/public/assets/Laurel.svg"
                alt="Laurel Right"
                className="w-12 h-12 lg:w-16 lg:h-16 -scale-x-100"
              />
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-3">
              <img
                src="/public/assets/Laurel.svg"
                alt="Laurel Left"
                className="w-12 h-12 lg:w-16 lg:h-16"
              />
              <div className="flex flex-col items-center justify-center text-center mt-2">
                <span className="text-xs font-semibold text-slate-700 leading-tight">
                  Introduced company
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl lg:text-2xl font-bold text-slate-700 tracking-tight">
                    3000
                  </span>
                  <span className="text-sm font-bold text-slate-700">
                    companies
                  </span>
                </div>
              </div>
              <img
                src="/public/assets/Laurel.svg"
                alt="Laurel Right"
                className="w-12 h-12 lg:w-16 lg:h-16 -scale-x-100"
              />
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-3">
              <img
                src="/public/assets/Laurel.svg"
                alt="Laurel Left"
                className="w-12 h-12 lg:w-16 lg:h-16"
              />
              <div className="flex flex-col items-center justify-center text-center mt-2">
                <span className="text-xs font-semibold text-slate-700 leading-tight">
                  Customer satisfaction
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-sm font-bold text-slate-700">
                    Obtained
                  </span>
                  <span className="text-xl lg:text-2xl font-bold text-slate-700 tracking-tight">
                    96%
                  </span>
                </div>
              </div>
              <img
                src="/public/assets/Laurel.svg"
                alt="Laurel Right"
                className="w-12 h-12 lg:w-16 lg:h-16 -scale-x-100"
              />
            </div>
          </div>

          {/* Call to Action Button */}
          <button className="bg-[#125c70] hover:bg-[#0c4354] text-white rounded-full px-8 py-4 flex items-center gap-10 text-lg font-semibold hover:-translate-y-1 transition-colors-transform duration-300 w-fit shadow-lg">
            Contact Us
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Right Column: Device Mockups */}
        {/* 4. Added max-height constraints (max-h-[40vh] lg:max-h-[75vh]) so the image perfectly scales inside the remaining flex space */}
        <img
          src="/public/assets/image 2.svg"
          alt="Hero Image"
          className="w-full max-w-2xl lg:max-w-none lg:w-auto max-h-[40vh] lg:max-h-[75vh] object-contain translate-x-0 md:translate-x-10 lg:translate-x-20"
        />
      </main>
    </div>
  );
}
