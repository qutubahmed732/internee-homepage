

export default function HowItWorks() {

  return (
    <section>
      <div className="bg-white text-black px-4 md:px-8 py-16 md:py-20 font-urbanist">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-start">

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 text-sm font-medium px-4 py-2 rounded-full mb-5">
              How It Works
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight mb-5">
              Start Fast.
              <br />
              Learn Smart.
              <br />
              Get Job‑Ready.
            </h2>
            <p className="text-gray-600 text-base md:text-lg mb-8">
              Follow three clear steps to start, learn, and earn your certificate.
              Everything is structured so you can move fast and stay focused.
            </p>
            <a
              className="inline-flex items-center bg-[#43A724] hover:bg-[#368a1d] text-white px-7 py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300"
              href="/internship"
            >
              Get Started Now
            </a>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div
              data-index={0}
              className="bg-white border border-gray-200 rounded-2xl p-7 transition-all duration-500 opacity-100 translate-y-0 "
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-[#43A724]/10 text-[#43A724] text-sm font-semibold">
                  01
                </div>
                <span className="text-sm text-gray-500">Step {/* */}01</span>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2">
                Sign Up &amp; Choose a Domain
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                Explore a wide range of internships across various industries, tailored
                to your skills.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs md:text-sm text-gray-600">
                <span className="px-3 py-1 rounded-full bg-gray-100">Fast setup</span>
                <span className="px-3 py-1 rounded-full bg-gray-100">Guided steps</span>
                <span className="px-3 py-1 rounded-full bg-gray-100">
                  Verified outcome
                </span>
              </div>
            </div>
            <div
              data-index={1}
              className="bg-white border border-gray-200 rounded-2xl p-7 transition-all duration-500 opacity-100 translate-y-0 delay-150"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-[#43A724]/10 text-[#43A724] text-sm font-semibold">
                  02
                </div>
                <span className="text-sm text-gray-500">Step {/* */}02</span>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2">
                Complete Your Application
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                Submit a short form and secure your internship opportunity in minutes.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs md:text-sm text-gray-600">
                <span className="px-3 py-1 rounded-full bg-gray-100">Fast setup</span>
                <span className="px-3 py-1 rounded-full bg-gray-100">Guided steps</span>
                <span className="px-3 py-1 rounded-full bg-gray-100">
                  Verified outcome
                </span>
              </div>
            </div>
            <div
              data-index={2}
              className="bg-white border border-gray-200 rounded-2xl p-7 transition-all duration-500 opacity-100 translate-y-0 delay-150"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-[#43A724]/10 text-[#43A724] text-sm font-semibold">
                  03
                </div>
                <span className="text-sm text-gray-500">Step {/* */}03</span>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2">
                Earn Your Certificate
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                Finish your internship, gain real experience, and receive a verified
                certificate.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs md:text-sm text-gray-600">
                <span className="px-3 py-1 rounded-full bg-gray-100">Fast setup</span>
                <span className="px-3 py-1 rounded-full bg-gray-100">Guided steps</span>
                <span className="px-3 py-1 rounded-full bg-gray-100">
                  Verified outcome
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}