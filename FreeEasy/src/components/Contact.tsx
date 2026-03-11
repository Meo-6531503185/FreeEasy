export default function Contact() {
  return (
    // Removed the Tailwind bg-[url(...)] class and added the style prop!
    <div
      className="w-full relative bg-[#F3F8FA] bg-cover bg-top bg-no-repeat font-sans"
      style={{ backgroundImage: "url('/assets/Vector 277.png')" }}
    >
      {/* Main content wrapper with padding to keep things centered and responsive */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-60 flex flex-col items-center z-10 relative">
        {/* ==========================================
            SECTION: Why You Can Trust Freeasy
            ========================================== */}

        {/* Glasses Icon Placeholder */}
        <img
          src="/assets/Icon/Glasses.svg"
          alt="Glasses"
          className="w-25 h-25"
        />

        {/* Title & Underline */}
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center tracking-wide mt-6">
          Why You Can Trust Freeasy
        </h2>
        <div className="w-12 h-1 bg-[#AEE16E] mt-5 mb-16"></div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full mb-32">
          {/* Card 1: Get Data Faster */}
          <div className="bg-white rounded-2xl p-8 flex flex-col shadow-xl hover:-translate-y-1 transition-transform duration-300">
            <div className="mb-6 h-12 flex items-center">
              <img
                src="/assets/Icon/DatabaseZap.svg"
                alt="Fast Data"
                className="w-15 object-contain"
              />
            </div>
            <h3 className="text-[#3B4C5E] text-lg font-bold mb-3">
              Get Data Faster
            </h3>
            <p className="text-[#3B4C5E] text-sm font-semibold leading-relaxed">
              Distribution in 10 minutes, results in hours or 1–2 business days
            </p>
          </div>

          {/* Card 2: Reduce Data Uncertainty */}
          <div className="bg-white rounded-2xl p-8 flex flex-col shadow-xl hover:-translate-y-1 transition-transform duration-300">
            <div className="mb-6 h-12 flex items-center">
              <img
                src="/assets/Icon/Lightbulb.svg"
                alt="Reduce Uncertainty"
                className="w-15 object-contain"
              />
            </div>
            <h3 className="text-[#3B4C5E] text-lg font-bold mb-3">
              Reduce Data Uncertainty
            </h3>
            <p className="text-[#3B4C5E] text-sm font-semibold leading-relaxed">
              Unscreened online responses may include careless or inconsistent
              answers.
            </p>
          </div>

          {/* Card 3: Instant Access */}
          <div className="bg-white rounded-2xl p-8 flex flex-col shadow-xl hover:-translate-y-1 transition-transform duration-300">
            <div className="mb-6 h-12 flex items-center">
              <img
                src="/assets/Icon/FilePieChart.svg"
                alt="Global Market"
                className="w-15 object-contain"
              />
            </div>
            <h3 className="text-[#3B4C5E] text-lg font-bold mb-3 leading-snug">
              Instant Access to <br className="hidden lg:block" /> Global Market
            </h3>
            <p className="text-[#3B4C5E] text-sm font-semibold leading-relaxed">
              Freeasy provides access to 20,000+ active respondents for scalable
              data collection.
            </p>
          </div>
        </div>

        {/* ==========================================
            SECTION: Final Contact Us CTA
            ========================================== */}
        <div className="text-center mt-12 mb-8 w-full">
          <p className="text-lg font-medium text-white mb-10 leading-relaxed tracking-wide">
            If you have any questions or would like a quote, please feel free to
            contact us first
          </p>

          <button className="bg-[#125c70] hover:bg-[#0c4354] text-white rounded-full px-12 py-4 flex items-center justify-center gap-4 text-lg font-semibold hover:-translate-y-1 transition-colors-transform duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.2)] w-fit mx-auto">
            Contact Us
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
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
      </div>
    </div>
  );
}
