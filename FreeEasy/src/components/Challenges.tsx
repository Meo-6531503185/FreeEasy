export default function Challenges() {
  return (
    <div className="min-h-screen bg-[#F0F8FA] px-6 py-20 md:px-20 lg:px-32 font-sans flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header Section */}
        <div className="mb-24">
          <h2 className="text-2xl md:text-4xl font-bold text-[#3B4C5E] leading-tight">
            Have You Faced These <br className="hidden md:block" />
            Survey Challenges ?
          </h2>
          <div className="w-12 h-1 mt-5 bg-[#AEE16E]"></div>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 max-w-5xl md:mt-40  mx-auto text-center">
          {/* Item 1: Research Takes Weeks */}
          <div className="flex flex-col items-center">
            <div className="w-25 h-25 rounded-full bg-[#E5F2F6] flex items-center justify-center mb-6 shadow-lg">
              {/* Replace src with your SVG path */}
              <img
                src="/assets/Icon/History.svg"
                alt="Research Takes Weeks"
                className="w-12 h-12"
              />
            </div>
            <h3 className="text-2xl font-bold text-[#3B4C5E] mb-2">
              Research Takes Weeks
            </h3>
            <p className="text-sm font-semibold text-gray-600">
              Weeks of process delay critical decisions.
            </p>
          </div>

          {/* Item 2: Budget Constraints (Staggered higher on desktop) */}
          <div className="flex flex-col items-center">
            <div className="w-25 h-25 rounded-full bg-[#E5F2F6] flex items-center justify-center mb-6 shadow-lg">
              {/* Replace src with your SVG path */}
              <img
                src="/assets/Icon/Wallet.svg"
                alt="Budget Constraints"
                className="w-12 h-12"
              />
            </div>
            <h3 className="text-2xl font-bold text-[#3B4C5E] mb-2">
              Budget Constraints
            </h3>
            <p className="text-sm font-semibold text-gray-600">
              Small projects go unvalidated.
            </p>
          </div>

          {/* Item 3: Not Enough Responses */}
          <div className="flex flex-col items-center">
            <div className="w-25 h-25 rounded-full bg-[#E5F2F6] flex items-center justify-center mb-6 shadow-lg">
              {/* Replace src with your SVG path */}
              <img
                src="/assets/Icon/MailQuestion.svg"
                alt="Not Enough Responses"
                className="w-12 h-12"
              />
            </div>
            <h3 className="text-2xl font-bold text-[#3B4C5E] mb-2">
              Not Enough Responses
            </h3>
            <p className="text-sm font-semibold text-gray-600">
              Insufficient data weakens reliability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
