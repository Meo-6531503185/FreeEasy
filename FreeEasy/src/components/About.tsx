export default function About() {
  return (
    <div className="font-sans text-[#3B4C5E] overflow-x-hidden">
      <section className="relative bg-gradient-to-b from-[#caeef5] to-[#7acbdc] pt-32 pb-24 px-6 md:px-20 lg:px-32">
        {/* The large white curve transition at the top */}
        <div className="absolute "></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12 flex flex-col items-center">
            <h2 className="text-3xl font-bold mb-2">What is</h2>
            <div className=" items-center flex flex-col">
              <img src="/assets/Logo.svg" alt="Freeasy" className="w-50" />
              <div className="w-12 h-1 mt-5 bg-[#AEE16E]"></div>
            </div>
            <p className="mt-8 text-sm font-semibold max-w-lg mx-auto leading-relaxed">
              This is a 24-hour self-administered survey tool that allows you to
              use online research more freely and easily than before.
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {/* Card 1 */}
            <div className="bg-[#e8f3f6] rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <img src="assets/Icon/FileText.svg" className="w-12" />
              <h3 className="text-lg font-bold mb-3 mt-5 leading-snug">
                Online Survey Platform
              </h3>
              <p className="text-xs font-semibold text-gray-600 leading-relaxed">
                Create and manage surveys anytime through a web-based
                self-service system.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#e8f3f6] rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <img src="/assets/Icon/BarChartBig.svg" className="w-12" />

              <h3 className="text-lg font-bold mb-3 mt-5 leading-snug">
                Survey Distribution & <br />
                Data Collection
              </h3>
              <p className="text-xs font-semibold text-gray-600 leading-relaxed">
                Deliver surveys to a large panel and collect results fast.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#e8f3f6] rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
              <img src="/assets/Icon/PieChart.svg" className="w-12" />
              <h3 className="text-lg font-bold mb-3 mt-5 leading-snug">
                Real-Time Management <br />& Analysis
              </h3>
              <p className="text-xs font-semibold text-gray-600 leading-relaxed">
                Track responses in real time and analyze data directly in your
                browser.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 3: How Freeasy Compares 
          ========================================== */}
      <section className="bg-[#7acbdc] pb-24 px-6 md:px-20 lg:px-32">
        {/* Main Table Card */}
        <div className="max-w-5xl mx-auto bg-[#F3F8FA] rounded-2xl p-8 md:p-12 shadow-lg mb-12">
          {/* Header */}
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-2">How Freeasy Compares</h2>
            <div className="w-12 h-1 bg-[#AEE16E] mx-auto mt-5 mb-4"></div>
            <p className="text-xs md:text-sm font-semibold text-gray-600">
              Purpose built for decision-making, not just research
            </p>
          </div>

          {/* Comparison Table */}
          <div className="w-full overflow-x-auto pb-4">
            {/* Using border-separate to allow independent border-radius on the Freeasy column */}
            <table
              className="w-full min-w-[700px] text-left border-separate"
              style={{ borderSpacing: 0 }}
            >
              <thead>
                <tr>
                  <th className="p-4 bg-transparent w-1/3 border-gray-200"></th>
                  <th className="p-4 text-center text-sm font-bold bg-white rounded-t-xl w-1/3 ">
                    Market Research Company
                  </th>
                  {/* Highlighted Header */}
                  <th className="p-4 text-center text-lg font-bold bg-[#13667c] text-white w-1/3 rounded-t-xl border-none">
                    Freeasy
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm font-semibold">
                {/* Row 1 */}
                <tr>
                  <td className="p-5 border-l border-t border-b rounded-tl-xl border-gray-200 bg-transparent">
                    Service Model
                  </td>
                  <td className="p-5 text-center border-b border-t border-gray-200 bg-white">
                    Full-service
                  </td>
                  <td className="p-5 text-center bg-[#d0ebef] border-b border-[#bbdbe0] text-[#13667c]">
                    Self-service (conducted by the customer)
                  </td>
                </tr>

                {/* Row 2 */}
                <tr>
                  <td className="p-5 border-l border-b border-gray-200 bg-transparent">
                    Timeline
                  </td>
                  <td className="p-5 text-center border-b border-gray-200 bg-white">
                    3–6 months
                  </td>
                  <td className="p-5 text-center bg-[#d0ebef] border-b border-[#bbdbe0] text-[#13667c]">
                    As fast as the same day
                  </td>
                </tr>

                {/* Row 3 */}
                <tr>
                  <td className="p-5 border-l border-b border-gray-200 bg-transparent">
                    Cost
                  </td>
                  <td className="p-5 text-center border-b border-gray-200 bg-white">
                    High cost
                  </td>
                  <td className="p-5 text-center bg-[#d0ebef] border-b border-[#bbdbe0] text-[#13667c]">
                    From 500 yen
                  </td>
                </tr>

                {/* Row 4 */}
                <tr>
                  <td className="p-5 border-l border-b border-gray-200 bg-transparent">
                    Flexibility
                  </td>
                  <td className="p-5 text-center border-b border-gray-200 bg-white text-gray-400">
                    ✕
                  </td>
                  <td className="p-5 text-center bg-[#d0ebef] border-b border-[#bbdbe0] text-[#13667c] font-black text-lg">
                    ◎
                  </td>
                </tr>

                {/* Row 5 */}
                <tr>
                  <td className="p-5 border-l border-b border-gray-200 bg-transparent rounded-bl-xl">
                    Asia Coverage
                  </td>
                  <td className="p-5 text-center border-b rounded-br-xl border-gray-200 bg-white">
                    <span className="text-gray-400 mr-1">△</span> (Partially
                    supported)
                  </td>
                  <td className="p-5 text-center bg-[#d0ebef] text-[#13667c] font-black text-lg rounded-b-xl border-b-0">
                    ◎
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Contact Us Button */}
        <div className="flex justify-center mb-10">
          <button className="bg-[#125c70] hover:bg-[#0c4354] text-white rounded-full px-12 py-4 flex items-center justify-center gap-4 text-lg font-semibold hover:-translate-y-1 transition-colors-transform duration-300 shadow-lg w-full max-w-sm md:max-w-xs">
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
      </section>
    </div>
  );
}
