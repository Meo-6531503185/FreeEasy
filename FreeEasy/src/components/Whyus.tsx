export default function Whyus() {
  const countries = [
    { name: "Japan", flag: "/assets/flags/japan.png" },
    { name: "Thailand", flag: "/assets/flags/thailand.png" },
    { name: "Indonesia", flag: "/assets/flags/indonesia.png" },
    { name: "Vietnam", flag: "/assets/flags/vietnam.png" },
    { name: "Hong Kong", flag: "/assets/flags/hong-kong.png" },
    { name: "Singapore", flag: "/assets/flags/singapore.png" },
    { name: "Taiwan", flag: "/assets/flags/taiwon.png" },
    { name: "China", flag: "/assets/flags/china.png" },
    { name: "Philippines", flag: "/assets/flags/philippines.png" },
    { name: "Malaysia", flag: "/assets/flags/malaysia.png" },
    { name: "United Arab Emirates", flag: "/assets/flags/uae.png" },
    { name: "South Korea", flag: "/assets/flags/south-korea.png" },
  ];

  return (
    <div className="w-full font-sans overflow-hidden flex flex-col relative">
      {/* ==========================================
          TOP SECTION: Light Background & Text
          ========================================== */}
      <section className="bg-[#F0F8FA] pt-20 px-6 md:px-12 lg:px-32 relative z-0">
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center">
          {/* Left Column: Spacer (image moved to overlay so it stacks on top) */}
          <div
            className="w-full md:w-1/2 flex justify-center mt-12 md:mt-0 -mb-16 md:-mb-32 min-h-[200px] md:min-h-0"
            aria-hidden="true"
          />

          {/* Right Column: Text Content */}
          <div className="w-full md:w-1/2 md:pl-12 lg:pl-20 pb-10 md:pb-24">
            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-bold text-[#3B4C5E] mb-4 tracking-tight">
              WHY <span className="text-[#2AB4CE]">Freeasy</span> ?
            </h2>

            {/* Accent Line */}
            <div className="w-12 h-1 bg-[#AEE16E] mt-5 mb-6"></div>

            {/* Description Paragraph */}
            <p className="text-[#3B4C5E] font-bold text-sm md:text-base leading-relaxed max-w-md">
              Freeasy combines speed, scale, and data integrity in one platform
              — delivering affordable surveys, 20,000+ active respondents, 1–2
              day turnaround, and patented AI-powered quality control.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          BOTTOM SECTION: Blue Background & Stats
          ========================================== */}
      <section className="bg-gradient-to-b from-[#75CADD] via-[#A8DBE7] to-[#F3F9FA] pt-28 md:pt-40 pb-20 px-6 md:px-12 lg:px-32 relative z-0">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {/* Stat 1: Time */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl md:text-5xl font-bold text-[#AEE16E]">
                10
              </span>
              <span className="text-lg md:text-xl font-bold text-white">
                minutes
              </span>
            </div>
            <div className="w-35 h-[2px] bg-white/70 my-4"></div>
            <span className="text-xl font-bold text-white tracking-wide">
              Launch in
            </span>
          </div>

          {/* Stat 2: Price */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl md:text-5xl font-bold text-[#AEE16E]">
                5$
              </span>
            </div>
            <div className="w-35 h-[2px] bg-white/70 my-4"></div>
            <span className="text-xl font-bold text-white tracking-wide">
              Starting
            </span>
          </div>

          {/* Stat 3: Scale */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl md:text-5xl font-bold text-[#AEE16E]">
                29
              </span>
              <span className="text-lg md:text-xl font-bold text-white">
                countries
              </span>
            </div>
            <div className="w-35 h-[2px] bg-white/70 my-4"></div>
            <span className="text-xl font-bold text-white tracking-wide">
              Respondents in Asia
            </span>
          </div>
        </div>

        <div className="mt-50 px-6 md:px-12 font-sans w-full max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-[2.5rem] font-bold text-[#1A2E3B] mb-6 tracking-tight">
              A Global Perspective — Right from Your Desktop.
            </h2>
            <p className="text-[#2A3E4B] text-sm md:text-base font-semibold max-w-3xl mx-auto leading-relaxed">
              Access research panels in 29 countries across Asia, Europe, and
              North America. <br className="hidden md:block" />
              Segment respondents by age, gender, and country, with email
              duplication checks included. <br className="hidden md:block" />A
              two-step survey option is available for more specific targeting.
            </p>
          </div>

          {/* Countries Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-8 max-w-5xl mx-auto">
            {countries.map((country, index) => (
              <div
                key={index}
                className="bg-[#F8FDFE] rounded-3xl p-6 md:py-8 flex flex-col items-center justify-center shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-transform duration-300"
              >
                {/* Flag Image Placeholder */}
                <div className="w-16 h-12 md:w-20 md:h-14 mb-4 overflow-hidden rounded-sm shadow-sm flex items-center justify-center bg-gray-100">
                  <img
                    src={country.flag}
                    alt={`${country.name} Flag`}
                    className="w-full h-full object-cover"
                    // Note: If some of your flag SVGs have different aspect ratios,
                    // 'object-cover' ensures they fill this box perfectly uniformly!
                  />
                </div>

                {/* Country Name */}
                <span className="text-sm md:text-base font-bold text-[#1A2E3B] text-center leading-tight">
                  {country.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image overlay: same position, stacks on top of both sections */}
      <div
        className="absolute top-0 left-0 right-0 z-50 pointer-events-none"
        aria-hidden="true"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-32 pt-20 pb-32">
          <div className="flex flex-col-reverse md:flex-row items-center">
            <div className="w-full md:w-1/2 flex justify-center mt-50 md:mt-0 md:-mb-32">
              <img
                src="/assets/gadgets.png"
                alt="Freeasy Laptop and Mobile Dashboard"
                className="w-full max-w-[320px] md:max-w-[500px] lg:max-w-[600px] object-contain drop-shadow-2xl"
              />
            </div>
            <div className="w-full md:w-1/2" />
          </div>
        </div>
      </div>
    </div>
  );
}
