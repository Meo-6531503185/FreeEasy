const PricingSection = () => (
  <section className="bg-[#F0F8FA] py-24 px-6 md:px-12">
    <div className="max-w-5xl mx-auto bg-[#2CA8C5] text-white rounded-lg px-20 py-10">
      <div className="text-center mb-10 flex flex-col items-center">
        <h2 className="text-4xl font-bold mb-6">Pricing</h2>
        <div className="w-12 h-1 bg-[#AEE16E]"></div>
        <p className="text-sm md:text-base mt-6 font-medium">
          Use all Freeasy features with no initial fees and no ongoing costs.
          <br />
          You only pay for the responses collected, starting from 20 JPY per
          question per respondent.
        </p>
      </div>

      {/* Formula Circles */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-10">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-[#1A2E3B] shadow-lg mb-3">
            <img
              src="/assets/Icon/Question.svg"
              alt="Question Mark"
              className="w-50"
            />
          </div>
          <span className="font-bold">1 Question</span>
        </div>
        <span className="text-2xl font-bold text-white/70 hidden md:block">
          X
        </span>
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-[#1A2E3B] shadow-lg mb-3">
            <img
              src="/assets/Icon/Reply.svg"
              alt="X"
              className="w-10 object-contain"
            />
          </div>
          <span className="font-bold">1 respondent</span>
        </div>
        <span className="text-2xl font-bold text-white/70 hidden md:block">
          X
        </span>
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-[#1A2E3B] shadow-lg mb-3">
            <img
              src="/assets/Icon/Yen.svg"
              alt="Yen"
              className="w-10 object-contain"
            />
          </div>
          <span className="font-bold">20 JPY</span>
        </div>
      </div>

      {/* Pricing Table */}
      <div className="overflow-x-auto mb-6">
        <table className="w-full min-w-[600px] text-center bg-white text-[#3B4C5E] rounded-lg overflow-hidden">
          <thead className="bg-[#E4ECEE] border-b border-white">
            <tr>
              <th className="p-4 border-r border-white"></th>
              <th className="p-4 border-r border-white">1 Question</th>
              <th className="p-4 border-r border-white">5 Questions</th>
              <th className="p-4 border-r border-white">10 Questions</th>
              <th className="p-4">30 Questions</th>
            </tr>
          </thead>
          <tbody className="font-semibold text-sm">
            <tr className="border-b border-[#E4ECEE]">
              <td className="p-4 bg-[#E4ECEE] border-b border-white">
                100 respondents
              </td>
              <td className="p-4 border-r border-[#E4ECEE]">¥5,000</td>
              <td className="p-4 border-r border-[#E4ECEE]">¥50,000</td>
              <td className="p-4 border-r border-[#E4ECEE]">¥100,000</td>
              <td className="p-4">¥150,000</td>
            </tr>
            <tr className="border-b border-[#E4ECEE]">
              <td className="p-4 bg-[#E4ECEE] border-b border-white">
                500 respondents
              </td>
              <td className="p-4 border-r border-[#E4ECEE]">¥10,000</td>
              <td className="p-4 border-r border-[#E4ECEE]">¥100,000</td>
              <td className="p-4 border-r border-[#E4ECEE]">¥200,000</td>
              <td className="p-4">¥300,000</td>
            </tr>
            <tr>
              <td className="p-4 bg-[#E4ECEE] border-b border-white">
                1,000 respondents
              </td>
              <td className="p-4 border-r border-[#E4ECEE]">¥20,000</td>
              <td className="p-4 border-r border-[#E4ECEE]">¥200,000</td>
              <td className="p-4 border-r border-[#E4ECEE]">¥400,000</td>
              <td className="p-4">¥600,000</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul className="text-xs text-white/90 space-y-1 list-disc list-inside px-2">
        <li>
          If the requested number of responses is not reached, the final fee
          will be calculated based on the actual number of completed responses.
        </li>
        <li>Screening is currently not supported for Freeasy Global.</li>
        <li>The minimum usage fee starts from ¥5,000.</li>
        <li>The number of questions is limited to 30.</li>
        <li>All prices are shown before tax.</li>
      </ul>
    </div>
  </section>
);

// ==========================================
// 7. BUSINESS & CLIENTS SECTION
// ==========================================
const BusinessAndClientsSection = () => (
  <section className="bg-[#F3F8FA] py-24 px-6 md:px-12">
    <div className="max-w-5xl mx-auto">
      {/* Perfect for any business */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-[#3B4C5E] mb-4">
          Perfect for any business
        </h2>
        <div className="w-12 h-1 bg-[#AEE16E] mx-auto mt-5 mb-6"></div>
        <p className="text-sm font-semibold text-[#3B4C5E]">
          Supporting Decision-Making Across a Wide Range of Industries
        </p>
      </div>

      {/* Changed to md:grid-cols-6 */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-24">
        {/* TOP ROW: 3 Items (Span 2 each) */}
        <div className="bg-[#E4F2F6] p-8 rounded-2xl md:col-span-2">
          <h3 className="text-xl font-bold text-[#3B4C5E] mb-3">
            Manufacturing Industry
          </h3>
          <p className="text-xs text-[#3B4C5E] font-medium leading-relaxed">
            It is used to quantify demand for new products and to assess risks
            before entering the market.
          </p>
        </div>

        <div className="bg-[#E4F2F6] p-8 rounded-2xl md:col-span-2">
          <h3 className="text-xl font-bold text-[#3B4C5E] mb-3">Education</h3>
          <p className="text-xs text-[#3B4C5E] font-medium leading-relaxed">
            It is used for curriculum development and understanding student
            needs.
          </p>
        </div>

        <div className="bg-[#E4F2F6] p-8 rounded-2xl md:col-span-2">
          <h3 className="text-xl font-bold text-[#3B4C5E] mb-3">
            Retail & Distribution
          </h3>
          <p className="text-xs text-[#3B4C5E] font-medium leading-relaxed">
            It is used to evaluate price acceptance and to validate product
            strategies.
          </p>
        </div>

        {/* BOTTOM ROW: 2 Items (Span 3 each) */}
        <div className="bg-[#E4F2F6] p-8 rounded-2xl md:col-span-3">
          <h3 className="text-xl font-bold text-[#3B4C5E] mb-3">
            Advertising Agencies & <br />
            Consulting
          </h3>
          <p className="text-xs text-[#3B4C5E] font-medium leading-relaxed">
            It is used to validate hypotheses for client proposals and measure
            advertising effectiveness.
          </p>
        </div>

        <div className="bg-[#E4F2F6] p-8 rounded-2xl md:col-span-3">
          <h3 className="text-xl font-bold text-[#3B4C5E] mb-3">
            Healthcare, Medical & <br />
            Cosmetics
          </h3>
          <p className="text-xs text-[#3B4C5E] font-medium leading-relaxed">
            It is used to research patient needs, improve services, and assess
            acceptance of new cosmetic concepts.
          </p>
        </div>
      </div>

      {/* Our Clients */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-[#3B4C5E] mb-4">Our Clients</h2>
        <div className="w-12 h-1 bg-[#AEE16E] mx-auto mt-5 mb-6"></div>
      </div>

      {/* Logos Placeholder Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-100">
        {/* Replace these imgs with your actual client logos */}
        <img
          src="/assets/Logos/kadokawa.png"
          alt="Kadokawa"
          className="h-8 object-contain"
        />
        <img
          src="/assets/Logos/eat&foods.png"
          alt="Eat & Foods"
          className="h-12 object-contain"
        />

        <img
          src="/assets/Logos/suntory.png"
          alt="Suntory"
          className="h-8 object-contain"
        />

        <img
          src="/assets/Logos/chinese text2.png"
          alt="chinese text2"
          className="h-8 object-contain"
        />
        <img
          src="/assets/Logos/house.png"
          alt="house"
          className="h-15 object-contain"
        />
        <img
          src="/assets/Logos/yamazen.png"
          alt="Yamazen"
          className="h-8 object-contain"
        />
        <img
          src="/assets/Logos/mizuno.png"
          alt="Mizuno"
          className="h-10 object-contain"
        />
        <img
          src="/assets/Logos/shueisha.png"
          alt="Shueisha"
          className="h-12 object-contain"
        />

        <img
          src="/assets/Logos/taito.png"
          alt="Mizuno"
          className="h-10 object-contain"
        />
        <img
          src="/assets/Logos/mian.png"
          alt="Taito"
          className="h-8 object-contain"
        />
        <img
          src="/assets/Logos/zojirushi.png"
          alt="Yamazen"
          className="h-10 object-contain"
        />
      </div>
    </div>
  </section>
);

// ==========================================
// 8. HOW IT WORKS SECTION
// ==========================================
const HowItWorksSection = () => (
  <section className="bg-[#F3F8FA] pb-32 px-6 md:px-12">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-[#3B4C5E] mb-4">How It Works</h2>
        <div className="w-12 h-1 bg-[#AEE16E] mx-auto mt-5 mb-6"></div>
        <p className="text-sm font-semibold text-[#3B4C5E]">
          Three simple steps to reliable survey results
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Step 1 */}
        <div className="bg-white border-2 border-[#3B4C5E] rounded-2xl p-8 flex flex-col h-full shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-2xl font-bold text-[#3B4C5E] w-1/2 leading-tight">
              Create a <br />
              survey
            </h3>
            <div className="w-12 h-12 rounded-full bg-[#AEE16E] text-[#3B4C5E] text-2xl font-bold flex items-center justify-center shrink-0">
              1
            </div>
          </div>
          <hr className="border-[#E4ECEE] mb-6" />
          <p className="text-sm text-[#3B4C5E] font-medium mb-8 flex-grow">
            Upload your questionnaire and define your target audience criteria.
          </p>
          <div className="w-full aspect-[4/3] bg-[#F8FDFE] rounded-lg border border-gray-100 flex items-center justify-center text-gray-300">
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 4h16v16H4z" opacity=".2" />
              <path d="M4 2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4a2 2 0 012-2zm0 2v16h16V4H4zm5.5 10.5l2.5 3.01L15.5 13l4.5 6H4l4.5-6z" />
            </svg>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-white border-2 border-[#3B4C5E] rounded-2xl p-8 flex flex-col h-full shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-2xl font-bold text-[#3B4C5E] w-1/2 leading-tight">
              Collect <br />
              responses
            </h3>
            <div className="w-12 h-12 rounded-full bg-[#AEE16E] text-[#3B4C5E] text-2xl font-bold flex items-center justify-center shrink-0">
              2
            </div>
          </div>
          <hr className="border-[#E4ECEE] mb-6" />
          <p className="text-sm text-[#3B4C5E] font-medium mb-8 flex-grow">
            Our platform automatically sends your survey to qualified
            respondents from our panel.
          </p>
          <div className="w-full aspect-[4/3] bg-[#F8FDFE] rounded-lg border border-gray-100 flex items-center justify-center text-gray-300">
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 4h16v16H4z" opacity=".2" />
              <path d="M4 2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4a2 2 0 012-2zm0 2v16h16V4H4zm5.5 10.5l2.5 3.01L15.5 13l4.5 6H4l4.5-6z" />
            </svg>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white border-2 border-[#3B4C5E] rounded-2xl p-8 flex flex-col h-full shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-2xl font-bold text-[#3B4C5E] w-1/2 leading-tight">
              Real-time <br />
              results
            </h3>
            <div className="w-12 h-12 rounded-full bg-[#AEE16E] text-[#3B4C5E] text-2xl font-bold flex items-center justify-center shrink-0">
              3
            </div>
          </div>
          <hr className="border-[#E4ECEE] mb-6" />
          <p className="text-sm text-[#3B4C5E] font-medium mb-8 flex-grow">
            Receive AI-filtered, high quality data in just 1–2 days.
          </p>
          <div className="w-full aspect-[4/3] bg-[#F8FDFE] rounded-lg border border-gray-100 flex items-center justify-center text-gray-300">
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 4h16v16H4z" opacity=".2" />
              <path d="M4 2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4a2 2 0 012-2zm0 2v16h16V4H4zm5.5 10.5l2.5 3.01L15.5 13l4.5 6H4l4.5-6z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ==========================================
// MAIN EXPORT (Assembles the entire page)
// ==========================================
export default function Pricing() {
  return (
    <div className="w-full font-sans overflow-x-hidden text-[#3B4C5E]">
      <PricingSection />
      <BusinessAndClientsSection />
      <HowItWorksSection />
    </div>
  );
}
